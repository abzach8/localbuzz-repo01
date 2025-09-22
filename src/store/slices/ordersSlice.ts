import {createSlice} from '@reduxjs/toolkit';

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [],
    loading: false,
  },
  reducers: {},
});

export default ordersSlice.reducer;