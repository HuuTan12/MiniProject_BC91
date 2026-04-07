import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FilterSidebar from './components/FilterSidebar';
import ProductCard from './components/ProductCard';
import ProductList from './components/ProductList';
import lodash from "lodash"

//1. đưa giá trị ng dùng nhập lên thanh url
//2. lấy url đưa xuống gọi api để state
//3. render ra giao diện

const Search = () => {

  //lọc giá lodash
  const handleSort = (type) => {
  const sorted = lodash.orderBy(arrProduct, ["price"], [type]);
  setArrayProduct(sorted);
};

  const [arrProduct,setArrayProduct] = useState([
    {
      "id": 5,
      "name": "nike air max 270",
      "alias": "nike-air-max-270",
      "price": 350,
      "description": "about this shoe:Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. ",
      "size": "[32,33,34,35]",
      "shortDescription": "about this shoe:Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      "quantity": 200,
      "deleted": false,
      "categories": "[{\"id\": \"NIKE\",\"category\":\"NIKE\"}]",
      "relatedProducts": "[7,6,5]",
      "feature": true,
      "image": "https://shop.cyberlearn.vn/images/nike-air-max-270-react.png"
    }

  ]);

  const [searchParam, setSearchParam] = useSearchParams(); // đưa lên thanh urll
  const keyword = searchParam.get(`keyword`);

  const getProductKeyWord = async () => {
    let k = searchParam.get(`keyword`);

    if(k) {
      try {
        const res = await axios.get(`https://shop.cyberlearn.vn/api/Product?keyword=${k}`);
        setArrayProduct(res.data.content);

      }catch(err) {
        console.log(err)
      }
    }
  }

  useEffect(() => {
    getProductKeyWord();

  },[keyword]);

  const handleSubmit = (e) => {
    e.preventDefault();
    getProductKeyWord();
  }
  return (
    <div>
      
      {/* SEARCH BAR */}
      <div className="bg-danger p-3" >
        <form className="container d-flex" onSubmit={handleSubmit}>
          <input
            type="text"
            className="form-control me-2"
            placeholder="Tìm sản phẩm..."
            onInput={(e)=>{
              const value = e.target.value;
              setSearchParam({
                keyword:value
              })
            }}
          />
          <button className="btn btn-light">Search</button>
        </form>
      </div>

      {/* CONTENT */}
      <div className="container mt-4">
        <div className="row">
          <FilterSidebar onSort={handleSort}/>
          <ProductList products={arrProduct} />
        </div>
      </div>
     

    </div>
  )
}

export default Search