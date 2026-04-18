import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Post } from '../../types';

const savedSlice = createSlice({
  name: 'saved',
  initialState: [] as Post[],
  reducers: {
    addSaved: (state, action: PayloadAction<Post>) => {
      state.push(action.payload);
    },
  },
});

export const { addSaved } = savedSlice.actions;
export default savedSlice.reducer;