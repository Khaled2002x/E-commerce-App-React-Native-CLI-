import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, store } from '../Redux/store';
import { logout, SetToken } from '../Redux/Slices/authSlice';

export const AxiosInstance = axios.create({
  baseURL: 'https://ecommerce.routemisr.com/api/',
  timeout: 6000,
  headers: {
    'Content-Type': 'application/json',
  },
});
AxiosInstance.interceptors.request.use(
  config => {
    const token = store?.getState()?.auth?.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  error => {
    return Promise.reject(error);
  },
);
AxiosInstance.interceptors.response.use(
  response => {
    const dispatch = store?.dispatch;
    if (response?.data?.token) {
      dispatch(SetToken(response.data.token));
    }
    return response;
  },
  error => {
    const dispatch = store?.dispatch;
    const code = error?.response?.status;
    if (code === 401) dispatch(logout());
    return Promise.reject(error);
  },
);
