import { useSelector, useDispatch } from "react-redux";
import { addRefuel } from "../slices/refuelSlice";
import RefuelForm from "../components/RefuelForm";

export default function AddRefuelPage() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const carId = useSelector((state) => state.cars.selectedCarId);

  const handleAdd = (refuelData) => {
    if (!user || !carId) return;

    dispatch(addRefuel({ uid: user.uid, carId, refuel: refuelData }));
  };

  return (
    <div>
      <h1>Add Refuel Event</h1>
      <RefuelForm onSubmit={handleAdd} />
    </div>
  );
}
