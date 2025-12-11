import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../slices/authSlice";
import refuelReducer from "../slices/refuelSlice";
import carReducer from "../slices/carSlice";

export default configureStore({
  reducer: {
    auth: authReducer,
    refuels: refuelReducer,
    cars: carReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "refuels/startRefuelListener/fulfilled",
          "cars/startCarListener/fulfilled",
        ],
        ignoredPaths: ["refuels.unsub", "cars.unsub"],
      },
    }),
});
