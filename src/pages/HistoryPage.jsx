import RefuelList from "../components/RefuelList";
import RefuelSummary from "../components/RefuelSummary";

export default function HistoryPage() {
  return (
    <div style={{ maxWidth: "700px", margin: "0 auto" }}>
      <RefuelList />
      <RefuelSummary />
    </div>
  );
}
