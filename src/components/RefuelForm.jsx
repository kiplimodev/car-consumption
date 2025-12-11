import { useState } from "react";

export default function RefuelForm({ onSubmit }) {
  const [date, setDate] = useState("");
  const [km, setKm] = useState("");
  const [liters, setLiters] = useState("");
  const [pricePerLiter, setPricePerLiter] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      date,
      km: Number(km),
      liters: Number(liters),
      pricePerLiter: Number(pricePerLiter),
    });

    // Reset form
    setDate("");
    setKm("");
    setLiters("");
    setPricePerLiter("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Date:</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>

      <div>
        <label>Odometer (km):</label>
        <input value={km} onChange={(e) => setKm(e.target.value)} />
      </div>

      <div>
        <label>Liters:</label>
        <input value={liters} onChange={(e) => setLiters(e.target.value)} />
      </div>

      <div>
        <label>Price per liter:</label>
        <input value={pricePerLiter} onChange={(e) => setPricePerLiter(e.target.value)} />
      </div>

      <button type="submit">Add Refuel</button>
    </form>
  );
}
