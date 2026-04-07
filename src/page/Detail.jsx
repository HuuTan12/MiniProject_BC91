import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
import useRouting from "./hooks/useRouting";
import { themGioHang } from "../redux/reducers/BTShopShoes";
import { useDispatch } from "react-redux";
const Detail = () => {
  const [activeSize, setActiveSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const dispatch = useDispatch();

  const {params} = useRouting();
  const [product,setProduct] = useState({
    "id": 1,
    "name": "vans black",
    "alias": "vans-black-black",
    "price": 200,
    "feature": false,
    "description": "about this shoe:Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. ",
    "size": [
      "32",
      "33",
      "34",
      "35"
    ],
    "shortDescription": "about this shoe:Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "quantity": 100,
    "image": "https://shop.cyberlearn.vn/images/vans-black-black.png",
    "categories": [
      {
        "id": "VANS_CONVERSE",
        "category": "VANS_CONVERSE"
      }
    ],
    "relatedProducts": [
      {
        "id": 2,
        "name": "vans old school",
        "alias": "vans-old-school",
        "feature": false,
        "price": 200,
        "description": "about this shoe:Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. ",
        "shortDescription": "about this shoe:Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        "image": "https://shop.cyberlearn.vn/images/van-old-school.png"
      },
      {
        "id": 3,
        "name": "converse chuck taylor",
        "alias": "converse-chuck-taylor",
        "feature": false,
        "price": 250,
        "description": "about this shoe:Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. ",
        "shortDescription": "about this shoe:Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        "image": "https://shop.cyberlearn.vn/images/converse-chuck-taylor.png"
      },
      {
        "id": 1,
        "name": "vans black",
        "alias": "vans-black-black",
        "feature": false,
        "price": 200,
        "description": "about this shoe:Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. ",
        "shortDescription": "about this shoe:Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        "image": "https://shop.cyberlearn.vn/images/vans-black-black.png"
      }
    ]
  },
  );
  const getProductDetail = async () => {
    try {
      const res = await axios.get(`https://apistore.cybersoft.edu.vn/api/Product/getbyid?id=${params.id}`);
      //lấy dữ liệu từu api về đưa về state
      setProduct(res.data.content);

    } catch(err) {
      console.log(err)
    }

  }
  useEffect(() => {
    getProductDetail();
  }, [params.id]);

  return (
    <div className="container mt-5">
      <h2 className="text-center fs-2 text-success">Trang sản phẩm chi tiết</h2>
      <h3>Sản phẩm chi tiết : {params.id}</h3>
      <div className="row g-5">
        {/* LEFT: Product image */}
        <div className="col-md-5">
          <img src={product.image} alt={product.name} className="w-100" />
        </div>

        {/* RIGHT: Product info */}
        <div className="col-md-7">
          <div className="bg-white p-4 rounded-4 shadow-sm">
            <h4 className="fw-bold">{product.name}</h4>

            <div className="mb-3">
              <span className="text-danger fs-4 fw-bold">
                {product.price.toLocaleString("vi-VN")}₫
              </span>
            </div>ac

            <p className="text-muted mb-4">{product.description}</p>

            {/* SIZE */}
            <div className="mb-4">
              <h6 className="fw-bold mb-2 fs-4">Chọn size:</h6>
              <div className="d-flex flex-wrap gap-2">
                {product?.size.map((size) => (
                  <button
                    key={size}
                    className={`btn ${
                      activeSize === size ? "btn-dark" : "btn-outline-dark"
                    }`}
                    onClick={() => setActiveSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* QUANTITY */}
            <div className="mb-4 d-flex align-items-center gap-3">
              <h6 className="fw-bold mb-0 fs-4">Số lượng:</h6>
              <div className="d-flex border rounded">
                <button
                  className="btn px-3"
                  onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
                >
                  -
                </button>
                <span className="px-3 d-flex align-items-center">
                  {quantity}
                </span>
                <button
                  className="btn px-3"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  +
                </button>
              </div>
            </div>

            {/* BUTTONS */}
            <div className="d-flex flex-column flex-md-row gap-3">
              <button className="btn btn-danger flex-fill rounded-pill py-2">
                Mua ngay
              </button>
              <button className="btn btn-outline-primary flex-fill rounded-pill py-2"
              onClick={(e) => {
                const action = themGioHang({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  quantity: quantity,
                });
                alert('Thêm vào giỏ hàng thành công');
                dispatch(action);
              }
              }
              
              >
                Thêm vào giỏ
              </button>
              <button className="btn btn-outline-primary flex-fill rounded-pill py-2">
                Mua trả sau
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <div className="mt-5">
        <h4 className="fw-bold mb-4">Sản phẩm liên quan</h4>
        <div className="row g-4">
          {product?.relatedProducts?.map((item,index) => (
            <div className="col-md-3" key={item.id} >
              <div className="card shadow border-0 rounded-4 h-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body text-center">
                  <h6 className="fw-bold">{item.name}</h6>
                  <p className="text-danger">
                    {item.price.toLocaleString("vi-VN")}₫
                  </p>
                  <NavLink
                    to={`/detail/${item.id}`}
                    className="btn btn-success w-100 rounded-pill"
                  >
                    Xem chi tiết
                  </NavLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Detail;