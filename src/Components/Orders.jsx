import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:3000/api/orders/my",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setOrders(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          color: "#fff",
          marginBottom: "30px",
        }}
      >
        My Orders 
      </h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
        }}
      >
        {orders.map((o) => (
          <div
            key={o._id}
            style={{
              backgroundColor: "#fff",
              width: "400px",
              padding: "25px",
              borderRadius: "12px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
              textAlign: "center",
            }}
          >
            <h3 style={{ marginBottom: "10px", color: "#333" }}>
              {o.productName}
            </h3>

            <p
              style={{
                fontWeight: "bold",
                fontSize: "18px",
                color: "#667eea",
                marginBottom: "10px",
              }}
            >
              ₹ {o.productPrice}
            </p>

            <p
              style={{
                marginBottom: "15px",
                fontWeight: "bold",
                color:
                  o.paymentStatus === "Success" ? "green" : "red",
              }}
            >
              Payment: {o.paymentStatus}
            </p>
{/* 
            <Link
              to={`/order/${o._id}`}
              style={{
                display: "inline-block",
                padding: "8px 15px",
                borderRadius: "6px",
                backgroundColor: "#667eea",
                color: "#fff",
                textDecoration: "none",
                fontSize: "14px",
              }}
            >
              View Details
            </Link> */}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Orders;