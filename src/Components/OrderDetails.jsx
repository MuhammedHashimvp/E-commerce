import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrder();
  }, []);

  const fetchOrder = async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:3000/api/orders/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setOrder(data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!order) return <p>Loading...</p>;

  return (
    <div style={{ padding: "40px" }}>
      <h2>{order.productName}</h2>
      <p>₹ {order.productPrice}</p>
      <p>Payment: {order.paymentStatus}</p>
      <button onClick={() => navigate(`/payment/${order.product}`)}>
        Buy Again
      </button>
    </div>
  );
}

export default OrderDetails;