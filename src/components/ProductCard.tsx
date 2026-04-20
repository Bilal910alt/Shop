import { Link } from "react-router-dom";
import { useCartStore } from "../store/cartStore";
export default function ProductCard({ item }: { item: any }) {
  const discountPrice = item.price * (1 - item.discountPercentage / 100);
  const addToCart = useCartStore((state) => state.addToCart);
  return (
    <Link to={`/product/${item.id}`} className="card_link">
      <div className="card">

        <div className="card_img_wrap">
          <img src={item.thumbnail} className="card_img" />
        </div>

        <div className="card_body">
          <h3 className="card_title">{item.title}</h3>

          <p className="card_desc">
            {item.description.slice(0, 60)}...
          </p>

          <p className="card_price">
            ${discountPrice.toFixed(2)}
          </p>
          <button
            className="card_btn"
            onClick={(e) => {
              e.preventDefault();
              addToCart(item);
            }}
          >
            <span> In Basket</span>
          </button>
          <div className="card_bottom">
            <span>⭐{item.rating}</span>
            <span>Stock: {item.stock}</span>
          </div>
        </div>

      </div>
    </Link>
  );
}