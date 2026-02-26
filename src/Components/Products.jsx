import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:3000/api/products"
      );
      setProducts(data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:3000/api/products/categories"
      );
      setCategories(data);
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
          fontSize: "32px",
        }}
      >
        Our Products
      </h2>

      {/* Category Dropdown */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <select
          onChange={(e) => setSelectedCategory(e.target.value)}
          value={selectedCategory}
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            border: "none",
            fontSize: "14px",
            minWidth: "220px",
            cursor: "pointer",
          }}
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c._id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Product Cards */}
      <div
        style={{
          display: "flex",
          gap: "25px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {products
          .filter((p) =>
            selectedCategory
              ? p.category?.name === selectedCategory
              : true
          )
          .map((p) => (
            <div
              key={p._id}
              style={{
                backgroundColor: "#fff",
                padding: "20px",
                borderRadius: "12px",
                width: "260px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                textAlign: "center",
                transition: "transform 0.3s ease",
              }}
            >
              {/* Product Image */}
              <img
                src={p.image}
                alt={p.name}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  marginBottom: "15px",
                }}
              />

              <h3
                style={{
                  marginBottom: "10px",
                  color: "#333",
                  fontSize: "18px",
                }}
              >
                {p.name}
              </h3>

              <p
                style={{
                  fontWeight: "bold",
                  fontSize: "18px",
                  marginBottom: "15px",
                  color: "#667eea",
                }}
              >
                ₹ {p.price}
              </p>

              <Link
                to={`/product/${p._id}`}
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
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Products;