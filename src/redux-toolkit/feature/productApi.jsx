import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../config/DataService";

export const getProducts = createAsyncThunk(
    'products/getProducts',

    async (_, { rejectWithValue }) => {
        try {
            const response = await API.get('/product/getall');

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


export const productEnquiry = createAsyncThunk(
    'products/Enquiry',

    async (enquiryData, { rejectWithValue }) => {
        console.log("Enquiry Data:", enquiryData); // Debugging line to check the enquiry data
        try {
            const response = await API.post('/enquiry/add', enquiryData);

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