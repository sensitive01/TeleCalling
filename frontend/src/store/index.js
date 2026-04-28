import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import phoneReducer from './phoneSlice';
import leadReducer from './leadSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        phone: phoneReducer,
        leads: leadReducer
    },
});

