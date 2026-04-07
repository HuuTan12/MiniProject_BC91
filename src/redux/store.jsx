import { configureStore } from "@reduxjs/toolkit";
import BTShopShoes from "./reducers/BTShopShoes";
import userReducer from "./reducers/UserLogin";

export const store = configureStore({
    reducer: {
        BTShopShoes:BTShopShoes,
        userReducer:userReducer
        
        
       
        
        



        
    }

})