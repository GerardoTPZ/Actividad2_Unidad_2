import { createSlice } from '@reduxjs/toolkit';

const menuSlice = createSlice({
  name: 'menu',
  initialState: 'tasks',
  reducers: {
    setMenu: (state, action) => action.payload
  }
});

export const { setMenu } = menuSlice.actions;
export default menuSlice.reducer;