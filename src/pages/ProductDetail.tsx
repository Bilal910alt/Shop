// src/pages/ProductDetail.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api/axios";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => {
      setProduct(res.data);
    });
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="product">
      <div className="product_card">

        <div className="product_slider">
          <Swiper spaceBetween={10} slidesPerView={1}>
            {product.images.map((img, i) => (
              <SwiperSlide key={i}>
                <img src={img} className="product_img" />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="product_info">
          <h1 className="product_title">{product.title}</h1>
          <p className="product_desc">{product.description}</p>

          <p className="product_price">
            {product.price} $
          </p>

          <p className="product_stock">
            In stock: {product.stock}
          </p>

          <button className="product_btn" onClick={() => navigate("/")}>
            ← Back
          </button>
        </div>

      </div>
    </div>
  );
}