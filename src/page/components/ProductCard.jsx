import React from "react";
import { NavLink } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="card product-card">
        <img src={product.image} className="card-img-top" />
        <div className="card-body">
          <h6 className="card-title">{product.name}</h6>
          <p className="text-danger fw-bold">{product.price}đ</p>
          <NavLink className="btn btn-outline-danger w-100">
            Xem chi tiết
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;