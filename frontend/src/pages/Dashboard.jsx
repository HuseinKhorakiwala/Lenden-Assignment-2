import TransferCard from "../components/TransferCard";
import TransactionTable from "../components/TransactionTable";

function Dashboard() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <h2 style={{ marginBottom: "20px" }}>Welcome, User</h2>

      <TransferCard />

      <div style={{ marginTop: "40px" }}>
        <TransactionTable />
      </div>
    </div>
  );
}

export default Dashboard;
