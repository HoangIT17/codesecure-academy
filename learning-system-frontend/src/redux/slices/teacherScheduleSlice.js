import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import scheduleTeacherService from '../../services/scheduleTeacherService';

/**
 * 🌟 ASYNC THUNK: Fetch Lecturer's Teaching Schedule
 * Logic: Lấy toàn bộ lịch dạy của giảng viên hiện tại
 */
export const fetchTeacherSchedules = createAsyncThunk(
  'teacherSchedule/fetchSchedules',
  async (_, { rejectWithValue }) => {
    try {
      const response = await scheduleTeacherService.getMySchedules();
      
      // 🔍 DEBUG: Kiểm tra cấu trúc trả về từ Service
      console.log("Teacher Schedule Response:", response);

      // 🛠️ FIX DATA EXTRACTION:
      // Giả sử Spring Boot trả về BaseResponse { status, message, data: [...] }
      // Nếu axiosInstance của bạn trả về response.data là BaseResponse
      // Thì dữ liệu thực sự nằm ở response.data
      const schedules = response.data || [];
      
      return schedules;
    } catch (error) {
      console.error("Fetch Teacher Schedule Error:", error);
      // Trả về message từ Backend nếu có
      const errorMessage = error.response?.data?.message || 'Error loading the lecturer\'s teaching schedule.';
      return rejectWithValue(errorMessage);
    }
  }
);

const teacherScheduleSlice = createSlice({
  name: 'teacherSchedule',
  initialState: {
    teacherSchedules: [],
    isTeacherLoading: false,
    teacherError: null,
  },
  reducers: {
    // Xóa dữ liệu khi Logout hoặc chuyển trang
    clearTeacherSchedules: (state) => {
      state.teacherSchedules = [];
      state.teacherError = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Trạng thái đang tải
      .addCase(fetchTeacherSchedules.pending, (state) => {
        state.isTeacherLoading = true;
        state.teacherError = null;
      })
      // Trạng thái thành công - Cập nhật dữ liệu vào Store
      .addCase(fetchTeacherSchedules.fulfilled, (state, action) => {
        state.isTeacherLoading = false;
        // 🌟 Quan trọng: Luôn đảm bảo đây là một mảng
        state.teacherSchedules = action.payload || [];
      })
      // Trạng thái lỗi
      .addCase(fetchTeacherSchedules.rejected, (state, action) => {
        state.isTeacherLoading = false;
        state.teacherError = action.payload;
        state.teacherSchedules = []; // Tránh lỗi render .map()
      });
  },
});

export const { clearTeacherSchedules } = teacherScheduleSlice.actions;
export default teacherScheduleSlice.reducer;