
import { createSlice } from '@reduxjs/toolkit';
import { getProducts, productEnquiry } from './productApi';
import { addRequestQuote } from './requestQuote';


const initialState = {
    user: null,
    token: null,

    loading: false,
    error: null,

    isAuthenticated: false,
    success: false,
    products: [],
};

const authSlice = createSlice({
    name: 'auth',

    initialState,

    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.success = false;
        },

        clearError: (state) => {
            state.error = null;
        },
    },

    extraReducers: (builder) => {

        // builder.addCase(loginUser.pending, (state) => {
        //     state.loading = true;
        //     state.error = null;
        //     state.success = false;
        // });

        // builder.addCase(loginUser.fulfilled, (state, action) => {
        //     state.loading = false;
        //     state.success = true;

        //     state.user = action.payload.user;
        //     state.token = action.payload.token;

        //     state.isAuthenticated = true;
        // });

        // builder.addCase(loginUser.rejected, (state, action) => {
        //     state.loading = false;
        //     state.error = action.payload;
        //     state.success = false;
        // });


        // builder.addCase(registerUser.pending, (state) => {
        //     state.loading = true;
        //     state.error = null;
        //     state.success = false;
        // });

        // builder.addCase(registerUser.fulfilled, (state, action) => {
        //     state.loading = false;
        //     state.success = true;
        //     state.error = null;
        // });

        // builder.addCase(registerUser.rejected, (state, action) => {
        //     state.loading = false;
        //     state.error = action.payload;
        //     state.success = false;
        // });
        builder.addCase(getProducts.fulfilled, (state, action) => {
            state.loading = false;
            state.success = true;

            state.products = action.payload;

        });
        ///product enquiry

        builder.addCase(productEnquiry.pending, (state) => {
            state.loading = true;
            state.error = null;
            state.success = false;
        });

        builder.addCase(productEnquiry.fulfilled, (state, action) => {
            state.loading = false;
            state.success = true;
            state.error = null;
        });

        builder.addCase(productEnquiry.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
            state.success = false;
        });

        builder.addCase(addRequestQuote.fulfilled, (state, action) => {
            state.loading = false;
            state.success = true;
            state.error = null;
        });


    },
});

export const { logout, clearError } = authSlice.actions;

export default authSlice.reducer;
