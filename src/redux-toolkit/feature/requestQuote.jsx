import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../config/DataService";

export const addRequestQuote = createAsyncThunk(
    'quote/requestQuote',

    async (requestQuoteData, { rejectWithValue }) => {
        console.log("Request Quote Data:", requestQuoteData); // Debugging line to check the request quote data
        try {
            const response = await API.post('/quote-request/add', requestQuoteData);

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                error.message ||
                'Login failed'
            );
        }
    }
);