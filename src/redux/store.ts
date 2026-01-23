import { configureStore } from '@reduxjs/toolkit';
import { authApi } from './services/api/auth';
import { productsApi } from './services/api/products';
import { voucherApi } from './services/api/voucher';
import authReducer from './slices/authSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [voucherApi.reducerPath]: voucherApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
    .concat(authApi.middleware)
    .concat(voucherApi.middleware)
    .concat(productsApi.middleware)
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;