import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getProfileActionApi, logoutActionApi } from "../redux/reducers/UserLogin";
import { httpClient } from "../util/Config";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { userProfile, userLogin } = useSelector((state) => state.userReducer || {});

  const [formData, setFormData] = useState({
    email: "",
    name: "",
    phone: "",
    gender: true,
    password: "",
  });

  // Lấy profile khi vào trang
  useEffect(() => {
    if (userLogin) {
      dispatch(getProfileActionApi());
    }
  }, [userLogin, dispatch]);

  // Cập nhật formData khi có dữ liệu từ API
  useEffect(() => {
    if (userProfile) {
      setFormData({
        email: userProfile.email || "",
        name: userProfile.name || "",
        phone: userProfile.phone || "",
        gender: userProfile.gender === true || userProfile.gender === "true",
        password: "",
      });
    }
  }, [userProfile]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "radio" || type === "checkbox" ? checked : value,
    });
  };

  const handleUpdateProfile = async () => {
    try {
      await httpClient.post("/api/Users/updateProfile", formData);
      alert("✅ Cập nhật thông tin thành công!");
      dispatch(getProfileActionApi());
    } catch (err) {
      alert(err.response?.data?.message || "Cập nhật thất bại!");
    }
  };

  const handleLogout = () => {
    dispatch(logoutActionApi());
    navigate("/login");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow border-0 rounded-4">
            <div className="card-header bg-primary text-white text-center py-3">
              <h3 className="mb-0 fw-bold">Profile</h3>
            </div>

            <div className="card-body p-5">
              {/* Avatar */}
              <div className="text-center mb-4">
                <img
                  src="https://i.pravatar.cc/150"
                  alt="avatar"
                  className="rounded-circle border border-3 border-primary"
                  style={{ width: "120px", height: "120px" }}
                />
                <h4 className="mt-3 fw-bold">{userProfile?.name || userLogin}</h4>
              </div>

              <div className="row g-4">
                <div className="col-md-6">
                  <label className="form-label fw-bold">Email</label>
                  <input type="email" className="form-control" value={formData.email} disabled />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-bold">Họ tên</label>
                  <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-bold">Số điện thoại</label>
                  <input type="text" className="form-control" name="phone" value={formData.phone} onChange={handleChange} />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-bold">Giới tính</label>
                  <div className="d-flex gap-4 mt-2">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="gender"
                        checked={formData.gender === true}
                        onChange={() => setFormData({ ...formData, gender: true })}
                      />
                      <label className="form-check-label">Nam</label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="gender"
                        checked={formData.gender === false}
                        onChange={() => setFormData({ ...formData, gender: false })}
                      />
                      <label className="form-check-label">Nữ</label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <button className="btn btn-primary w-100 py-3 fw-bold" onClick={handleUpdateProfile}>
                  Cập nhật thông tin
                </button>
              </div>

              <hr className="my-5" />

              {/* Tab Navigation */}
              <ul className="nav nav-tabs mb-4">
                <li className="nav-item">
                  <button className="nav-link active" data-bs-toggle="tab" data-bs-target="#order">
                    Order History
                  </button>
                </li>
                <li className="nav-item">
                  <button className="nav-link" data-bs-toggle="tab" data-bs-target="#favourite">
                    Favourite
                  </button>
                </li>
              </ul>

              <div className="tab-content">
                
                <div className="tab-pane fade show active" id="order">
                  {userProfile?.orders && userProfile.orders.length > 0 ? (
                    <table className="table table-bordered">
                      <thead className="table-light">
                        <tr>
                          <th>ID</th>
                          <th>Ngày đặt</th>
                          <th>Sản phẩm</th>
                          <th>Tổng tiền</th>
                        </tr>
                      </thead>
                      <tbody>
                        {userProfile.orders.map((order, index) => (
                          <tr key={order.id || index}>
                            <td>{order.id || index + 1}</td>
                            <td>{order.date || "01-19-2025"}</td>
                            <td>
                              {order.orderDetail
                                ? order.orderDetail.map((item) => item.productName || item.name).join(", ")
                                : "Sản phẩm"}
                            </td>
                            <td className="text-end fw-bold">
                              {order.totalPrice
                                ? order.totalPrice.toLocaleString("vi-VN")
                                : "1,000,000"} ₫
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <p className="text-muted text-center py-4">Chưa có đơn hàng nào</p>
                  )}
                </div>

                {/* Favourite */}
                <div className="tab-pane fade" id="favourite">
                  <p className="text-muted text-center py-4">Chưa có sản phẩm yêu thích</p>
                </div>
              </div>

              <div className="text-center mt-4">
                <button className="btn btn-danger" onClick={handleLogout}>
                  Đăng xuất
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;