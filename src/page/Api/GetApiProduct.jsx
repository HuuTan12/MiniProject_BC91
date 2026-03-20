import React, { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const GetApiProduct = () => {
  
  
  const [arrProduct, setarrProduct] = useState([
    {
      sizes: [32, 33, 34, 35],
      id: 2,
      name: "vans old school",
      alias: "vans-old-school",
      price: 200,
      description:
        "about this shoe:Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. ",
      size: "[32,33,34,35]",
      shortDescription:
        "about this shoe:Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      quantity: 200,
      deleted: false,
      categories: '[{"id": "VANS_CONVERSE","category":"VANS_CONVERSE"}]',
      relatedProducts: "[3,2,1]",
      feature: true,
      image: "https://apistore.cybersoft.edu.vn/images/van-old-school.png",
      imgLink: "https://apistore.cybersoft.edu.vn/images/van-old-school.png",
    },
  ]);

  const getApiProduct = async () => {
    try {
      const res = await axios.get(`https://shop.cyberlearn.vn/api/Product`);
      setarrProduct(res.data.content);
      console.log(res.data.content);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
      getApiProduct();
    },[]);

  return (
    <div className="container mt-5">
      <h3 className="text-center text-success">Danh sách các sản phẩm giày</h3>
      <div className="row mt-5 g-5">
        {arrProduct?.map((item) => {
          return (
            <div className="col-md-3 " key={item.id}>
              <div className="card shadow border-0 rounded-4  ">
                <img src={item.image} className="card-img-top" alt="Giày" style={{ height: "200px", objectFit: "cover" }}/>
                <div className="card-body text-center">
                  <h5 className="fw-bold">{item.name}</h5>
                  <p className="text-muted">{item.shortDescription}</p>
                  <h6 className="text-danger">{item.price}</h6>
                  <NavLink
                    to={`detail/${item.id}`}
                    className="btn btn-success w-100 rounded-pill"
                  >
                    Xem chi tiết
                  </NavLink>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GetApiProduct;
