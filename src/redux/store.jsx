import { configureStore } from "@reduxjs/toolkit";
import HandEventShopshoes from "./reducer/HandEventShopShoes..jsx";

export const store = configureStore({
  reducer: {
    //Nơi chứa toàn bộ state ứng dụng
    HandEventShopshoes: HandEventShopshoes
  }
});