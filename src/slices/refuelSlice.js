// src/slices/refuelSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  query,
  where
} from "firebase/firestore";

// Listen to refuels for selected car
export const startRefuelListener = createAsyncThunk(
  "refuels/startRefuelListener",
  async ({ uid, carId }, { dispatch }) => {

    const q = query(
      collection(db, "users", uid, "cars", carId, "refuels")
    );

    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      dispatch(setRefuels(data));
    });

    return unsub;
  }
);

// Add a refuel
export const addRefuel = createAsyncThunk(
  "refuels/addRefuel",
  async ({ uid, carId, refuel }) => {
    await addDoc(
      collection(db, "users", uid, "cars", carId, "refuels"),
      refuel
    );
  }
);

// Delete a refuel
export const deleteRefuel = createAsyncThunk(
  "refuels/deleteRefuel",
  async ({ uid, carId, refuelId }) => {
    await deleteDoc(
      doc(db, "users", uid, "cars", carId, "refuels", refuelId)
    );
  }
);

const refuelSlice = createSlice({
  name: "refuels",
  initialState: {
    items: [],
    unsub: null
  },
  reducers: {
    setRefuels(state, action) {
      state.items = action.payload;
    },
    stopRefuelListener(state) {
      if (state.unsub) state.unsub();
      state.unsub = null;
      state.items = [];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(startRefuelListener.fulfilled, (state, action) => {
      state.unsub = action.payload;
    });
  }
});

export const { setRefuels, stopRefuelListener } = refuelSlice.actions;
export default refuelSlice.reducer;
