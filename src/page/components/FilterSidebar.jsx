import React from "react";

const FilterSidebar = () => {
  return (
    <div className="col-md-3">
      <div className="bg-white p-3 rounded">
        <h5>Bộ lọc</h5>
        <hr />

        <p><strong>Danh mục</strong></p>
        <div className="form-check">
          <input className="form-check-input" type="checkbox" />
          <label className="form-check-label">Giày</label>
        </div>

        <div className="form-check">
          <input className="form-check-input" type="checkbox" />
          <label className="form-check-label">Áo</label>
        </div>

        <hr />

        <p><strong>Giá</strong></p>
        <input type="range" className="form-range" />

        <button className="btn btn-danger w-100 mt-3">
          Áp dụng
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;