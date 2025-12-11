import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Routes, Route, Navigate, Link } from "react-router-dom";

import AuthPage from "./pages/AuthPage";
import AddRefuelPage from "./pages/AddRefuelPage";
import HistoryPage from "./pages/HistoryPage";

import { watchAuthState } from "./slices/authSlice";
import { startCarListener, stopCarListener } from "./slices/carSlice";
import { startRefuelListener, stopRefuelListener } from "./slices/refuelSlice";

import CarSelector from "./components/CarSelector";

export default function App() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const carId = useSelector((state) => state.cars.selectedCarId);

  useEffect(() => {
    dispatch(watchAuthState());
  }, []);

  useEffect(() => {
    if (user) dispatch(startCarListener(user.uid));
    else dispatch(stopCarListener());
  }, [user]);

  useEffect(() => {
    if (user && carId) {
      dispatch(startRefuelListener({ uid: user.uid, carId }));
    } else {
      dispatch(stopRefuelListener());
    }
  }, [user, carId]);

  return (
    <div>
      <CarSelector />

      <nav>
        <Link to="/auth">Auth</Link>{" "}
        <Link to="/add">Add</Link>{" "}
        <Link to="/history">History</Link>
      </nav>

      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/add" element={user ? <AddRefuelPage /> : <Navigate to="/auth" />} />
        <Route path="/history" element={user ? <HistoryPage /> : <Navigate to="/auth" />} />
        <Route path="*" element={<Navigate to="/auth" />} />
      </Routes>
    </div>
  );
}
