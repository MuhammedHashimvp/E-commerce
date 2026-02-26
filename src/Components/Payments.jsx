import { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function Payment() {
  const { id } = useParams();
  const [status, setStatus] = useState("Success");
  const navigate = useNavigate();

  const handlePayment = async () => {
    try {
      await axios.post(
        "http://localhost:3000/api/orders",
        {
          productId: id,
          paymentStatus: status,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      navigate("/orders");
    } catch (error) {
      console.error(error);
      alert("Payment failed");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "40px",
          borderRadius: "15px",
          width: "400px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            marginBottom: "25px",
            color: "#333",
            fontSize: "26px",
          }}
        >
          Payment 
        </h2>

        <p style={{ marginBottom: "10px", fontWeight: "bold" }}>
          Select Payment Status
        </p>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginBottom: "25px",
            fontSize: "14px",
          }}
        >
          <option value="Success">Success</option>
          <option value="Failure">Failure</option>
        </select>

        <button
          onClick={handlePayment}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#667eea",
            color: "#fff",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            marginBottom: "15px",
          }}
        >
          Confirm Payment 
        </button>

        <button
          onClick={() => navigate("/products")}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #667eea",
            backgroundColor: "#fff",
            color: "#667eea",
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default Payment;