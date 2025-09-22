import {createSlice} from '@reduxjs/toolkit';

const requestsSlice = createSlice({
  name: 'requests',
  initialState: {
    requests: [],
    loading: false,
  },
  reducers: {},
});

export default requestsSlice.reducer;