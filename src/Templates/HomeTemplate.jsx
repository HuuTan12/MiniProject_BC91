import React from "react";
import { Outlet } from "react-router-dom";
import HeaderHome from "../page/components/HeaderHome";
const HomeTemplate = () => {
  return (
    <div className="home-page">
      <HeaderHome />
      <div className="home-content">
        <Outlet />
      </div>
    </div>
  );
};

export default HomeTemplate;
