import "./assets/css/index.css";

import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomeTemplate from "./Templates/HomeTemplate";
import Detail from "./page/Detail";
import Cart from "./page/Cart";
import Search from "./page/Search";
import Login from "./page/Login";
import Register from "./page/Register";
import Profile from "./page/Profile";
import GetApiProduct from "./page/Api/GetApiProduct";
import ProtectedRoute from "./page/components/ProtectedRoute";
//import store và Provider và react-redux để kết nối toàn ứng dụng với redux
import { Provider } from "react-redux";
import { store } from "./redux/store";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={store}>
      <Routes>
        <Route path="/" element={<HomeTemplate />}>
          <Route index element={<GetApiProduct />} />
          <Route path="detail/:id" element={<Detail />} />
          <Route path="search" element={<Search />} />
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </Provider>
  </BrowserRouter>,
);
