import React, { useState } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginActionThunk } from "../redux/reducers/UserLogin"; // ← import thunk login
import { httpClient } from "../util/Config";

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      confirmPassword: "",
      name: "",
      gender: true,
      phone: "",
    },

    validationSchema: yup.object().shape({
      email: yup.string().email("Email không hợp lệ").required("Email là bắt buộc"),
      password: yup.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự").required("Mật khẩu là bắt buộc"),
      confirmPassword: yup
        .string()
        .oneOf([yup.ref("password"), null], "Mật khẩu xác nhận không khớp")
        .required("Vui lòng xác nhận mật khẩu"),
      name: yup.string().required("Họ tên là bắt buộc"),
      phone: yup
        .string()
        .matches(/^[0-9]{10}$/, "Số điện thoại phải là 10 số")
        .required("Số điện thoại là bắt buộc"),
    }),

    onSubmit: async (values) => {
      setLoading(true);

      const payload = {
        email: values.email,
        password: values.password,
        name: values.name,
        gender: values.gender,
        phone: values.phone,
      };

      try {
        // 1. Đăng ký
        await httpClient.post("/api/Users/signup", payload);
        
        alert("🎉 Đăng ký thành công!");

        // 2. Tự động ĐĂNG NHẬP ngay
        await dispatch(loginActionThunk({ email: values.email, password: values.password }));

        // 3. Chuyển thẳng sang trang Profile
        navigate("/profile");

      } catch (err) {
        console.error(err.response?.data);
        const message = err.response?.data?.message || "Đăng ký thất bại!";
        alert("❌ " + message);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <>
      <div className="container py-5">
        <div className="card shadow-lg p-4 rounded-4">
          <h3 className="fw-bold mb-4 text-center">Register</h3>
          <hr />

          <form onSubmit={formik.handleSubmit}>
            <div className="row">
              {/* Cột trái */}
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <div className="position-relative">
                    <i className="fa fa-envelope position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                    <input
                      type="email"
                      className="form-control ps-5"
                      placeholder="Nhập email"
                      name="email"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.email}
                    />
                  </div>
                  <p className="text-danger small">{formik.errors.email}</p>
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <div className="position-relative">
                    <i className="fa fa-lock position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                    <input
                      type={formik.values.showPass ? "text" : "password"}
                      className="form-control ps-5 pe-5"
                      placeholder="Nhập mật khẩu"
                      name="password"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.password}
                    />
                    <i
                      className={`fa ${formik.values.showPass ? "fa-eye-slash" : "fa-eye"} position-absolute top-50 end-0 translate-middle-y me-3`}
                      style={{ cursor: "pointer" }}
                      onClick={() => formik.setFieldValue("showPass", !formik.values.showPass)}
                    ></i>
                  </div>
                  <p className="text-danger small">{formik.errors.password}</p>
                </div>

                <div className="mb-3">
                  <label className="form-label">Confirm Password</label>
                  <div className="position-relative">
                    <i className="fa fa-lock position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                    <input
                      type={formik.values.showConfirm ? "text" : "password"}
                      className="form-control ps-5 pe-5"
                      placeholder="Nhập lại mật khẩu"
                      name="confirmPassword"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.confirmPassword}
                    />
                    <i
                      className={`fa ${formik.values.showConfirm ? "fa-eye-slash" : "fa-eye"} position-absolute top-50 end-0 translate-middle-y me-3`}
                      style={{ cursor: "pointer" }}
                      onClick={() => formik.setFieldValue("showConfirm", !formik.values.showConfirm)}
                    ></i>
                  </div>
                  <p className="text-danger small">{formik.errors.confirmPassword}</p>
                </div>
              </div>

              {/* Cột phải */}
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <div className="position-relative">
                    <i className="fa fa-user position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                    <input
                      type="text"
                      className="form-control ps-5"
                      placeholder="Nhập họ tên"
                      name="name"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.name}
                    />
                  </div>
                  <p className="text-danger small">{formik.errors.name}</p>
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone</label>
                  <div className="position-relative">
                    <i className="fa fa-phone position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                    <input
                      type="text"
                      className="form-control ps-5"
                      placeholder="Nhập số điện thoại"
                      name="phone"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.phone}
                    />
                  </div>
                  <p className="text-danger small">{formik.errors.phone}</p>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Gender</label>
                  <div className="d-flex gap-4">
                    <div className="form-check">
                      <input
                        type="radio"
                        className="form-check-input"
                        name="gender"
                        checked={formik.values.gender === true}
                        onChange={() => formik.setFieldValue("gender", true)}
                      />
                      <label className="form-check-label">Male</label>
                    </div>
                    <div className="form-check">
                      <input
                        type="radio"
                        className="form-check-input"
                        name="gender"
                        checked={formik.values.gender === false}
                        onChange={() => formik.setFieldValue("gender", false)}
                      />
                      <label className="form-check-label">Female</label>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn w-100 mt-4 text-white fw-bold py-3"
                  style={{
                    background: "linear-gradient(135deg, #6a11cb, #2575fc)",
                    borderRadius: "25px",
                  }}
                >
                  {loading ? "Đang xử lý..." : "Register"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Footer giữ nguyên */}
     
    </>
  );
};

export default Register;