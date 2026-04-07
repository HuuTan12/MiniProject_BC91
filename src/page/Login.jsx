import React, { useEffect } from "react";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginActionThunk } from "../redux/reducers/UserLogin";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { userLogin } = useSelector((state) => state.userReducer || {});

  // === THAY ĐỔI Ở ĐÂY: Chuyển sang trang Cart sau khi login thành công ===
  useEffect(() => {
    if (userLogin) {
      navigate("/cart");       
    }
  }, [userLogin, navigate]);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    onSubmit: (values) => {
      dispatch(loginActionThunk(values));
    },
  });

  return (
    <div className="min-vh-100 d-flex align-items-center" style={{ backgroundColor: "#f0f2f5" }}>
      <div className="container">
        <div className="row justify-content-center align-items-center g-5">

          {/* LEFT SIDE */}
          <div className="col-lg-6 text-center text-lg-start">
            <h1 className="fw-bold mb-3" style={{ color: "#1877f2", fontSize: "4.5rem", letterSpacing: "-4px" }}>
              facebook
            </h1>
            <p className="fs-3 text-dark" style={{ maxWidth: "480px" }}>
              Facebook giúp bạn kết nối và chia sẻ với mọi người trong cuộc sống của bạn.
            </p>
          </div>

          {/* RIGHT SIDE - Login Form */}
          <div className="col-lg-6 col-xl-5">
            <div className="card border-0 shadow-lg rounded-4 p-4">
              <div className="card-body">
                <form onSubmit={formik.handleSubmit}>
                  <div className="mb-3">
                    <input
                      type="text"
                      className="form-control form-control-lg py-3"
                      placeholder="Email hoặc số điện thoại"
                      name="email"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="password"
                      className="form-control form-control-lg py-3"
                      placeholder="Mật khẩu"
                      name="password"
                      value={formik.values.password}
                      onChange={formik.handleChange}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 fw-bold py-3 mb-3"
                    style={{ backgroundColor: "#1877f2", border: "none" }}
                  >
                    Đăng nhập
                  </button>
                </form>

                <button
                  type="button"
                  className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2 py-3"
                  style={{ backgroundColor: "#1877f2", border: "none" }}
                  onClick={() => alert("Chức năng Login Facebook đang được triển khai...")}
                >
                  <i className="fab fa-facebook-f me-2"></i>
                  Continue with Facebook
                </button>

                <div className="text-center mt-4">
                  <span className="text-muted">Bạn chưa có tài khoản? </span>
                  <a href="/register" className="text-primary fw-bold text-decoration-none">
                    Đăng ký ngay
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;