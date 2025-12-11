import { Link, Outlet } from "react-router-dom";
import CarSelector from "../components/CarSelector";
import { useSelector } from "react-redux";

export default function Layout() {
  const user = useSelector((state) => state.auth.user);

  return (
    <div style={{ padding: "2rem" }}>
      <nav style={{ marginBottom: "1.5rem" }}>
        <Link to="/add" style={{ marginRight: "1rem" }}>
          Add Refuel
        </Link>

        <Link to="/history" style={{ marginRight: "1rem" }}>
          History
        </Link>

        {/* Only show car selector when logged in */}
        {user && <CarSelector />}
      </nav>

      <Outlet />
    </div>
  );
}
