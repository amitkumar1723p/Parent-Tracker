

// 📁 src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from './api/baseApi.js';
import alertReducer from './slices/alertSlice.js';
import { locationApi } from "./api/locationApi";
// import authReducer from './slices/authSlice.js';

export const store = configureStore({
  reducer: {
    // auth: alertReducer,
    alert: alertReducer,
    [baseApi.reducerPath]: baseApi.reducer,
    [locationApi.reducerPath]: locationApi.reducer,

  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(

      baseApi.middleware,
      locationApi.middleware   // 👈 IMPORTANT
    ),
  // ⚠️ NOTE: `enhancers` का इस्तेमाल करें remotedev जोड़ने के लिए
  // enhancers: [devToolsEnhancer({ realtime: true })],
});
