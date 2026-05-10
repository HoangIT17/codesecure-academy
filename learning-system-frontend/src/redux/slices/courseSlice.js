import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import courseService from '../../services/courseService';

export const fetchAllCourses = createAsyncThunk(
  'course/fetchAll',
  async (params, { rejectWithValue }) => {
    try {
      const response = await courseService.getAllCourses(params);
      // Vì axiosInstance đã return response.data, nên ở đây response chính là BaseResponse
      return response.data; // Trả về object Page (content, totalElements...)
    } catch (error) {
      return rejectWithValue(error.response?.data || "Lỗi kết nối");
    }
  }
);

const courseSlice = createSlice({
  name: 'course',
  initialState: {
    courses: [],
    pagination: { total: 0, current: 1, pageSize: 10 },
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllCourses.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.courses = action.payload.content;
        state.pagination.total = action.payload.totalElements;
      })
      .addCase(fetchAllCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default courseSlice.reducer;