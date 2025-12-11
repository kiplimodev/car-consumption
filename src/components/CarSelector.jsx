import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import {
  addCar,
  selectCar,
} from "../slices/carSlice";

export default function CarSelector() {
  const dispatch = useDispatch();

  const cars = useSelector((state) => state.cars?.items || []);
  const selectedCarId = useSelector((state) => state.cars?.selectedCarId);
  const user = useSelector((state) => state.auth.user);

  const [newCar, setNewCar] = useState("");

  const handleAdd = () => {
    if (!newCar.trim() || !user) return;
    dispatch(addCar({ uid: user.uid, name: newCar }));
    setNewCar("");
  };

  return (
    <div style={{ marginBottom: "1rem" }}>
      <h3>Select Car</h3>

      {cars.length === 0 && (
        <p>No cars yet. Add one!</p>
      )}

      {cars.length > 0 && (
        <select
          value={selectedCarId || ""}
          onChange={(e) => dispatch(selectCar(e.target.value))}
        >
          <option value="">-- choose --</option>
          {cars.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      )}

      <div style={{ marginTop: "0.5rem" }}>
        <input
          value={newCar}
          onChange={(e) => setNewCar(e.target.value)}
          placeholder="New car name"
        />
        <button onClick={handleAdd} style={{ marginLeft: "0.5rem" }}>
          Add Car
        </button>
      </div>
    </div>
  );
}
