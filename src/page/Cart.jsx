import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { xoaGioHang, capNhatSoLuong } from "../redux/reducers/BTShopShoes";
import { httpClient } from "../util/Config";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { gioHang } = useSelector((state) => state.BTShopShoes);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Tính tổng tiền
  const tongTien = gioHang.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  // Submit Order - Gọi API theo yêu cầu dự án
  const handleSubmitOrder = async () => {
    if (gioHang.length === 0) {
      alert("Giỏ hàng trống!");
      return;
    }

    try {
      const orderDetail = gioHang.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      }));

      await httpClient.post("/api/Users/order", { orderDetail });

      alert("🎉 Đặt hàng thành công!");
      navigate("/"); // về trang chủ sau khi order
    } catch (err) {
      alert(err.response?.data?.message || "Đặt hàng thất bại!");
    }
  };

  // Nếu giỏ hàng trống
  if (gioHang.length === 0) {
    return (
      <div className="container mt-5 text-center py-5">
        <h2>Giỏ hàng trống</h2>
        <p className="text-muted">Bạn chưa có sản phẩm nào trong giỏ hàng.</p>
        <button className="btn btn-primary" onClick={() => navigate("/")}>
          Về trang chủ
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4 fw-bold">Carts</h2>

      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Img</th>
              <th>Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {gioHang.map((item) => (
              <tr key={item.id}>
                <td className="fw-bold">{item.id}</td>
                <td>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: "80px", height: "80px", objectFit: "cover" }}
                  />
                </td>
                <td>{item.name}</td>
                <td>{item.price.toLocaleString("vi-VN")} ₫</td>

                {/* Số lượng */}
                <td>
                  <div className="d-flex align-items-center justify-content-center">
                    <button
                      className="btn btn-outline-secondary btn-sm px-3"
                      onClick={() =>
                        dispatch(capNhatSoLuong({ id: item.id, quantity: item.quantity - 1 }))
                      }
                    >
                      –
                    </button>
                    <span className="mx-4 fw-bold fs-5">{item.quantity}</span>
                    <button
                      className="btn btn-outline-secondary btn-sm px-3"
                      onClick={() =>
                        dispatch(capNhatSoLuong({ id: item.id, quantity: item.quantity + 1 }))
                      }
                    >
                      +
                    </button>
                  </div>
                </td>

                <td className="fw-bold text-end">
                  {(item.price * item.quantity).toLocaleString("vi-VN")} ₫
                </td>

                <td>
                  <button
                    className="btn btn-info btn-sm me-2 text-white"
                    style={{ backgroundColor: "#6f42c1" }} // màu tím như trong ảnh
                  >
                    EDIT
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => dispatch(xoaGioHang(item.id))}
                  >
                    DELETE
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tổng tiền + Nút Submit Order */}
      <div className="d-flex justify-content-end mt-4">
        <div className="text-end">
          <h4 className="mb-3">
            Tổng cộng:{" "}
            <span className="text-danger fw-bold">
              {tongTien.toLocaleString("vi-VN")} ₫
            </span>
          </h4>
          <button
            className="btn btn-warning btn-lg px-5 py-3 fw-bold"
            onClick={handleSubmitOrder}
          >
            SUBMIT ORDER
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;