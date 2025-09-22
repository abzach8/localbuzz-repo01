import {createSlice} from '@reduxjs/toolkit';

const bidsSlice = createSlice({
  name: 'bids',
  initialState: {
    bids: [],
    loading: false,
  },
  reducers: {},
});

export default bidsSlice.reducer;