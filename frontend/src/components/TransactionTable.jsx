import { useEffect, useState } from "react";
import api from "../api";

function TransactionTable() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    api.get("history/")
      .then((res) => setTransactions(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h3>Transaction History</h3>

      <table
        style={{
          width: "100%",
          marginTop: "10px",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th align="left">Sender</th>
            <th align="left">Receiver</th>
            <th align="right">Amount</th>
            <th align="left">Time</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id}>
              <td>{tx.sender}</td>
              <td>{tx.receiver}</td>
              <td align="right">{tx.amount}</td>
              <td>{new Date(tx.timestamp).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;
