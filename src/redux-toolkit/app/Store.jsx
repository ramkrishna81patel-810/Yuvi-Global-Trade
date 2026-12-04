import { configureStore } from "@reduxjs/toolkit";

import productReducer from '../feature/createSlice'

export const store = configureStore({
    reducer: {
        products: productReducer,
    },
});
