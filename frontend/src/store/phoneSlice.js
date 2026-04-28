import { createSlice } from '@reduxjs/toolkit';

const phoneSlice = createSlice({
    name: 'phone',
    initialState: {
        numberToDial: '',
        autoDial: false
    },
    reducers: {
        dialNumber: (state, action) => {
            state.numberToDial = action.payload;
            state.autoDial = true;
        },
        resetPhone: (state) => {
            state.autoDial = false;
        }
    }
});

export const { dialNumber, resetPhone } = phoneSlice.actions;
export default phoneSlice.reducer;
