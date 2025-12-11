// src/slices/carSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
} from "firebase/firestore";

// Listen to user's cars
export const startCarListener = createAsyncThunk(
  "cars/startCarListener",
  async (uid, { dispatch }) => {
    const q = query(collection(db, "users", uid, "cars"));

    const unsub = onSnapshot(q, (snap) => {
      const cars = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      dispatch(setCars(cars));
    });

    return unsub;
  }
);

// Add a new car
export const addCar = createAsyncThunk(
  "cars/addCar",
  async ({ uid, name }) => {
    await addDoc(collection(db, "users", uid, "cars"), { name });
  }
);

const carSlice = createSlice({
  name: "cars",
  initialState: {
    items: [],
    selectedCarId: null,
    unsub: null,
  },
  reducers: {
    setCars(state, action) {
      state.items = action.payload;

      // Auto-select first car
      if (!state.selectedCarId && state.items.length > 0) {
        state.selectedCarId = state.items[0].id;
      }
    },
    selectCar(state, action) {
      state.selectedCarId = action.payload;
    },
    stopCarListener(state) {
      if (state.unsub) state.unsub();
      state.unsub = null;
      state.items = [];
      state.selectedCarId = null;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(startCarListener.fulfilled, (state, action) => {
      state.unsub = action.payload;
    });
  }
});

export const { setCars, selectCar, stopCarListener } = carSlice.actions;
export default carSlice.reducer;
