// src/redux/reducers/UserLoginReducer.js
import { createSlice } from '@reduxjs/toolkit';
import { httpClient } from '../../util/Config';
import {
  ACCESSTOKEN,
  getLocalStorageString,
  removeStore,
  saveCookie,
  saveLocalStorageString,
  USERLOGIN,
} from '../../util/Config';

// Lấy dữ liệu từ localStorage khi reload trang
const userLoginDefault = getLocalStorageString(USERLOGIN);
const accessTokenDefault = getLocalStorageString(ACCESSTOKEN);

const initialState = {
  userLogin: userLoginDefault || null,
  accessToken: accessTokenDefault || null,
  userProfile: null,
};

const UserLogin = createSlice({
  name: 'userReducer',           // ← tên slice
  initialState,
  reducers: {
    loginAction: (state, action) => {
      state.userLogin = action.payload.userLogin;
      state.accessToken = action.payload.accessToken;
    },

    getProfileAction: (state, action) => {
      state.userProfile = action.payload;
    },

    logoutAction: (state) => {
      state.userLogin = null;
      state.accessToken = null;
      state.userProfile = null;
    },
  },
});

export const { loginAction, getProfileAction, logoutAction } = UserLogin.actions;
export default UserLogin.reducer;

// ====================== THUNK ACTION ======================

// Action bạn đang import trong LoginB.js
export const loginActionThunk = (userLogin) => async (dispatch) => {
  try {
    const res = await httpClient.post('/api/Users/signin', userLogin);

    const payload = {
      userLogin: res.data?.content?.email || res.data?.content,
      accessToken: res.data?.content?.accessToken,
    };

    dispatch(loginAction(payload));

    // Lưu token
    saveLocalStorageString(USERLOGIN, payload.userLogin);
    saveLocalStorageString(ACCESSTOKEN, payload.accessToken);
    saveCookie(USERLOGIN, payload.userLogin, 7);
    saveCookie(ACCESSTOKEN, payload.accessToken, 7);

    // ==================== THÊM THÔNG BÁO ====================
    alert("✅ Đăng nhập thành công!");

  } catch (err) {
    console.error(err);
    alert(err.response?.data?.message || "Đăng nhập thất bại!");
  }
};

// Lấy thông tin profile (dùng sau khi login)
export const getProfileActionApi = () => async (dispatch) => {
  try {
    const res = await httpClient.post('/api/Users/getProfile');
    dispatch(getProfileAction(res.data?.content));
  } catch (err) {
    console.error('Lấy profile thất bại', err);
  }
};

// Đăng xuất
export const logoutActionApi = () => (dispatch) => {
  removeStore(USERLOGIN);
  removeStore(ACCESSTOKEN);
  dispatch(logoutAction());
};