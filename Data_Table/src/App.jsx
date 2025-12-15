import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Payment from "./pages/Payment";
import "./App.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const filteredProducts = products.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === "" || item.category === category)
  );

  return (
    <div className="container">
      <h1>Discover Our Products</h1>

      <div className="top-bar">
        <input
          type="text"
          placeholder="Search products..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="men">Men</option>
          <option value="women">Women</option>
          <option value="kids">Kids</option>
        </select>
      </div>

      <div className="grid">
        {filteredProducts.map(product => (
          <div className="card" key={product.id}>
            <img src={product.image} />
            <h3>{product.title}</h3>
            <p>{product.description}</p>
            <p><b>₹ {product.price}</b></p>
            <button onClick={() => navigate("/payment")}>
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/payment" element={<Payment />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
