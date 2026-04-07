import React from "react";
import { Outlet } from "react-router-dom";
import HeaderHome from "../page/components/HeaderHome";
import Footer from "../page/components/Footer";
const HomeTemplate = () => {
  return (
    <div className="home-page">
      <HeaderHome />
      <div className="home-content">
        <Outlet />
      </div>
      <div className="footer">
        <Footer />
      </div>
    </div>
    
  );
};

export default HomeTemplate;
