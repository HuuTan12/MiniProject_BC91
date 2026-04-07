import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children }) => {
  const { userLogin } = useSelector((state) => state.userReducer || {});

  // Nếu chưa đăng nhập → chuyển về Login
  if (!userLogin) {
    alert("Bạn phải đăng nhập để vào giỏ hàng!");
    return <Navigate to="/login" replace />;
  }

  // Đã đăng nhập → cho phép vào trang Cart
  return children;
};

export default ProtectedRoute;