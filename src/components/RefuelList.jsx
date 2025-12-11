import { useSelector, useDispatch } from "react-redux";
import { deleteRefuel } from "../slices/refuelSlice";
import { selectRefuels } from "../selectors/refuelSelectors";

export default function RefuelList() {
  const dispatch = useDispatch();
  const uid = useSelector((state) => state.auth.user?.uid);
  const carId = useSelector((state) => state.cars.selectedCarId);

  // Sort refuels by km ascending
  const refuels = [...useSelector(selectRefuels)].sort((a, b) => a.km - b.km);

  const handleDelete = (refuelId) => {
    if (!uid || !carId) return;

    dispatch(
      deleteRefuel({
        uid,
        carId,
        refuelId,
      })
    );
  };

  return (
    <div>
      <h1>Refuel History</h1>

      {refuels.length === 0 && <p>No refuel events found.</p>}

      <ul>
        {refuels.map((r, index) => {
          const prev = refuels[index - 1];
          const kmDiff = prev ? r.km - prev.km : null;

          const consumption =
            kmDiff && kmDiff > 0
              ? ((r.liters / kmDiff) * 100).toFixed(2)
              : null;

          return (
            <li key={r.id} style={{ marginBottom: "1rem" }}>
              <strong>{r.date}</strong> – {r.km} km – {r.liters} L –{" "}
              {r.pricePerLiter} €/L
              {kmDiff !== null && (
                <>
                  {" "}
                  – driven {kmDiff} km – {consumption} L/100km
                </>
              )}
              <button
                onClick={() => handleDelete(r.id)}
                style={{ marginLeft: "10px" }}
              >
                Delete
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
