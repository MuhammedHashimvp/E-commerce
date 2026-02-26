import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:3000/api/products/${id}`
      );
      setProduct(data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!product)
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #667eea, #764ba2)",
          color: "#fff",
          fontSize: "20px",
        }}
      >
        Loading...
      </div>
    );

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
            marginBottom: "15px",
            color: "#333",
            fontSize: "26px",
          }}
        >
          {product.name}
        </h2>

        <p
          style={{
            fontSize: "22px",
            fontWeight: "bold",
            color: "#667eea",
            marginBottom: "25px",
          }}
        >
          ₹ {product.price}
        </p>

        <button
          onClick={() => navigate(`/payment/${product._id}`)}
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
          Buy Now 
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
          Back to Products
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;