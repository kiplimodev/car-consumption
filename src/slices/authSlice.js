import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

export const signupUser = createAsyncThunk(
  "auth/signupUser",
  async ({ email, password }) => {
    await createUserWithEmailAndPassword(auth, email, password);
  }
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }) => {
    await signInWithEmailAndPassword(auth, email, password);
  }
);

export const logoutUser = createAsyncThunk("auth/logoutUser", async () => {
    await signOut(auth);
});

export const watchAuthState = createAsyncThunk(
  "auth/watchAuthState",
  async (_, { dispatch }) => {
    onAuthStateChanged(auth, (user) => {
      dispatch(setUser(user ? { uid: user.uid, email: user.email } : null));
      dispatch(setLoading(false));
    });
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: true
  },
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    }
  },
});

export const { setUser, setLoading } = authSlice.actions;
export default authSlice.reducer;
