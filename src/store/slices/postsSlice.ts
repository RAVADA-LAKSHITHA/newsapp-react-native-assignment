import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Post } from '../../types';

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async (page: number) => {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_limit=10&_page=${page}`
    );
    return res.json();
  }
);

interface PostsState {
  data: Post[];
  loading: boolean;
  page: number;
}

const initialState: PostsState = {
  data: [],
  loading: false,
  page: 1,
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchPosts.pending, state => {
        state.loading = true;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.data = [...state.data, ...action.payload];
        state.page += 1;
      });
  },
});

export default postsSlice.reducer;