import React from "react";

const FilterSidebar = ({onSort}) => {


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
        <button 
          className="btn btn-outline-primary w-100 mb-2"
          onClick={() => onSort("asc")}
        >
          Giá thấp → cao
        </button>

        <button 
          className="btn btn-outline-danger w-100"
          onClick={() => onSort("desc")}
        >
          Giá cao → thấp
        </button>

        <button className="btn btn-danger w-100 mt-3">
          Áp dụng
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;