import { useState } from "react";
import api from "../api";

function TransferCard() {
  const [receiverId, setReceiverId] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const handleTransfer = async () => {
    setError("");

    try {
      await api.post("transfer/", {
        receiver_id: receiverId,
        amount: amount,
      });

      window.location.reload(); // simple real-time update
    } catch (err) {
      setError(err.response?.data?.error || "Transfer failed");
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h3>Send Money</h3>

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <input
          type="number"
          placeholder="Receiver ID"
          value={receiverId}
          onChange={(e) => setReceiverId(e.target.value)}
          style={{ flex: 1, padding: "10px" }}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ flex: 1, padding: "10px" }}
        />
        <button
          onClick={handleTransfer}
          style={{
            padding: "10px 16px",
            backgroundColor: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Transfer
        </button>
      </div>

      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>
          {error}
        </p>
      )}
    </div>
  );
}

export default TransferCard;
