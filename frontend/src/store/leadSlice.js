import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_BASE_URL } from '../config';

const API_URL = `${API_BASE_URL}/api/leads`;

export const getLeads = createAsyncThunk('leads/getAll', async (_, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user.token;
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const response = await axios.get(API_URL, config);
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data);
    }
});

const leadSlice = createSlice({
    name: 'leads',
    initialState: {
        leads: [],
        isLoading: false,
        isError: false,
        message: ''
    },
    reducers: {
        resetLeads: (state) => {
            state.isLoading = false;
            state.isError = false;
            state.message = '';
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getLeads.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getLeads.fulfilled, (state, action) => {
                state.isLoading = false;
                state.leads = action.payload;
            })
            .addCase(getLeads.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload.message;
            });
    }
});

export const { resetLeads } = leadSlice.actions;
export default leadSlice.reducer;
