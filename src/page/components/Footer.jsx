import React from 'react'

const Footer = () => {
  return (
      <footer className="bg-dark text-light py-5 mt-auto">
      <div className="container">
        <div className="row gy-4">
          {/* Về chúng tôi */}
          <div className="col-md-3">
            <h6 className="fw-bold text-white mb-3">Về chúng tôi</h6>
            <p className="small">
              Website bán giày chính hãng, cập nhật xu hướng mới nhất.
            </p>
          </div>

          {/* Liên kết */}
          <div className="col-md-3">
            <h6 className="fw-bold text-white mb-3">Liên kết</h6>
            <p className="mb-2 small">Trang chủ</p>
            <p className="mb-2 small">Sản phẩm</p>
            <p className="mb-2 small">Giỏ hàng</p>
            <p className="mb-2 small">Liên hệ</p>
          </div>

          {/* Hỗ trợ */}
          <div className="col-md-3">
            <h6 className="fw-bold text-white mb-3">Hỗ trợ</h6>
            <p className="mb-2 small">Chính sách đổi trả</p>
            <p className="mb-2 small">Chính sách bảo hành</p>
            <p className="mb-2 small">Hướng dẫn mua hàng</p>
          </div>

          {/* Liên hệ */}
          <div className="col-md-3">
            <h6 className="fw-bold text-white mb-3">Liên hệ</h6>
            <p className="small mb-2">
              <strong>Email:</strong> support@gmail.com
            </p>
            <p className="small">
              <strong>Phone:</strong> 0123 456 789
            </p>
          </div>
        </div>

        <hr className="my-4 border-secondary" />

        <div className="text-center small text-light">
          © 2026 Shoe Store | All Rights Reserved | Design by Hữu Tân 😎
        </div>
      </div>
    </footer>
  )
}

export default Footer