import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  mangsanpham: [],
  gioHang: [
    
  ],
};

const BTShopShoes = createSlice({
  name: "BTShopShoes",
  initialState,
  reducers: {
    // Thêm sản phẩm vào giỏ
    themGioHang: (state, action) => {
      const spClick = { 
        ...action.payload, 
        quantity: action.payload.quantity || 1 
      };

      const spTrongGio = state.gioHang.find(sp => sp.id === spClick.id);

      if (spTrongGio) {
        spTrongGio.quantity += spClick.quantity;
      } else {
        state.gioHang.push(spClick);
      }
    },

    // Xóa một sản phẩm
    xoaGioHang: (state, action) => {
      const id = action.payload;
      state.gioHang = state.gioHang.filter(sp => sp.id !== id);
    },

    // Cập nhật số lượng
    capNhatSoLuong: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.gioHang.find(sp => sp.id === id);
      if (item) {
        item.quantity = quantity > 0 ? quantity : 1;
      }
    },

    // ✅ MỚI: Xóa toàn bộ giỏ hàng (dùng sau khi submit order thành công)
    clearGioHang: (state) => {
      state.gioHang = [];
    },
  },
});

// Export actions
export const { 
  themGioHang, 
  xoaGioHang, 
  capNhatSoLuong, 
  clearGioHang 
} = BTShopShoes.actions;

export default BTShopShoes.reducer;