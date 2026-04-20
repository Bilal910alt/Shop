
import { useEffect, useState } from "react";
import { useProductStore } from "../store/productStore";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import SortSelect from "../components/SortSelect";
import { Link } from "react-router-dom";

export default function Home() {
  const { products, fetchProducts, page, limit, sort } =
    useProductStore();
  const [search, setSearch] = useState("");
  useEffect(() => {
    fetchProducts();
  }, []);


  const start = page * limit;
  const visible = products.slice(start, start + limit);


  const sorted = [...visible].sort((a, b) => {
    if (sort === "price") return a.price - b.price;
    if (sort === "stock") return a.stock - b.stock;
    return 0;
  });
  const filtered = sorted.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="home">
      <div className="header">
        <Link to="/cart" className="cart_link">
          🛒 Basket
        </Link>
      </div>
      <h1 className="home_title">Products</h1>

      <div className="top_bar">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search_input"
        />

        <SortSelect />
      </div>

      <div className="product_grid">
        {filtered.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>

      <Pagination />
    </div>
  );
}