import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";

export default function GetApiProduct() {
  const [products, setProducts] = useState([]);

  const getProductApi = async () => {
    try {
      const res = await axios.get("https://shop.cyberlearn.vn/api/Product");
      setProducts(res.data.content);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getProductApi();
  }, []);

  return (
    <div className="container mt-4">
      {/* <h2 className="mb-4 text-center text-uppercase text-success"  >Danh sách sản phẩm</h2> */}
      <div className="bg-dark text-white p-5 text-center mt-5">
        <h1>🛍️ Shoes Shop</h1>
        <p>Chọn giày xịn - Giá sinh viên 😎</p>
      </div>

      <div className="row mt-4">
        {products?.map((item) => {
          return (
            <div className="col-4 mb-4" key={item.id}>
              <div className="card p-3 h-100">
                <img src={item.image} alt="" className="w-100" />

                <h5 className="mt-2">{item.name}</h5>
                <p>{item.price}$</p>

                <NavLink to={`/detail/${item.id}`} className="btn btn-success">
                  View Detail
                </NavLink>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}