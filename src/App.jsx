import { Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Products from "./Components/Products";
import ProductDetail from "./Components/ProductsDetails";
import Payment from "./Components/Payments";
import Orders from "./Components/Orders";
import OrderDetail from "./Components/OrderDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/products" element={<Products />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/payment/:id" element={<Payment />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/orders/:id" element={<OrderDetail />} />
    </Routes>
  );
}

export default App;