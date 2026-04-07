import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const HeaderHome = () => {
  const { gioHang } = useSelector((state) => state.BTShopShoes);
  const total = gioHang.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark ">
      <div className="container p-2">
        <NavLink className="navbar-brand d-flex align-items-center" to="/">
          <span style={{ fontSize: "24px", marginRight: "8px" }}>👟</span>
          <span style={{ fontWeight: "bold" }}>
            Shop <span style={{ color: "#0d6efd" }}>Shoes</span>
          </span>
        </NavLink>

        {/* Toggle mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item me-3">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "nav-link bg-light text-dark px-3 py-1 rounded"
                    : "nav-link text-white"
                }
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item me-3">
              <NavLink
                to="/search"
                className={({ isActive }) =>
                  isActive
                    ? "nav-link bg-light text-dark px-3 py-1 rounded"
                    : "nav-link text-white"
                }
              >
                Search
              </NavLink>
            </li>
            <NavLink to="/profile" className="btn btn-outline-light">
              Profile
            </NavLink>
          </ul>

          {/* Right side */}
          <div className="d-flex align-items-center gap-3 me-3">
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive
                  ? "nav-link bg-light text-dark px-3 py-1 rounded"
                  : "nav-link text-white"
              }
            >
              <span style={{ fontSize: "20px" }}>
                🛒 Cart <span className="badge bg-danger">{total}</span>
              </span>
            </NavLink>

            <NavLink to="/login" className="btn btn-outline-light me-3">
              Login
            </NavLink>

            <NavLink to="/register" className="btn btn-primary me-3">
              Register
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default HeaderHome;
