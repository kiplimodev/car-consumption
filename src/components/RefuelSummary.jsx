import { useSelector } from "react-redux";
import {
  selectTotalKm,
  selectTotalCost,
  selectAverageConsumption
} from "../selectors/refuelSelectors";

export default function RefuelSummary() {
  const totalKm = useSelector(selectTotalKm);
  const totalCost = useSelector(selectTotalCost);
  const avg = useSelector(selectAverageConsumption);

  return (
    <div style={{ marginTop: "2rem" }}>
      <h2>Summary</h2>

      <p>Total kilometers driven: {totalKm} km</p>
      <p>Total costs: {totalCost.toFixed(2)} €</p>
      <p>Average consumption: {avg} L/100km</p>
    </div>
  );
}
