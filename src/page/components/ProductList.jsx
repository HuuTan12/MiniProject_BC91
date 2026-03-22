import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products }) => {
  return (
    <div className="col-md-9">
      <h5 className="text-center text-uppercase mt-3 fs-2">
        Kết quả tìm kiếm
      </h5>

      <div className="row">
        {products?.map((item, index) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;