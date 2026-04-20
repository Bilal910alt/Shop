import { useCartStore } from "../store/cartStore";
import { useNavigate } from "react-router-dom";
import type { CartItem } from "../types/product";
export default function Cart() {
    const { cart, removeFromCart, addToCart } = useCartStore();
    const navigate = useNavigate();

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );


    if (cart.length === 0) {
        return <h2 style={{ color: "white" }}>            <button className="product_btn" onClick={() => navigate("/")}>
            ← Back
        </button>Basket none</h2>
            ;
    }

    return (
        <div className="cart">
            <button className="product_btn" onClick={() => navigate("/")}>
                ← Back
            </button>
            <h1>🛒 Basket</h1>
            <div className="cart_list">
                {cart.map((item) => (
                    <div key={item.id} className="cart_item">

                        <img src={item.thumbnail} className="cart_img" />

                        <div className="cart_info">
                            <h3>{item.title}</h3>
                            <p>{item.price}$</p>

                            <div className="cart_controls">
                                <button onClick={() => addToCart(item)}>+</button>
                                <span>{item.quantity}</span>
                                <button onClick={() => removeFromCart(item.id)}>
                                    x
                                </button>
                            </div>
                        </div>

                    </div>
                ))}
            </div>

            <h2 className="cart_total">Resultt: {total.toFixed(2)} $</h2>

        </div>
    );
}