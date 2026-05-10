import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { studentService } from '../../services/studentService';

/**
 * 🚀 ASYNC THUNK: Fetch personal study schedule
 */
export const fetchStudentScheduleAction = createAsyncThunk(
    'studentSchedule/fetch',
    async (_, { rejectWithValue }) => {
        try {
            const response = await studentService.getStudentSchedule();
            
            // 🔍 DEBUG: Mở Console (F12) để xem cục này trả về gì
            console.log("LMS_DEBUG: API Response:", response);

            // Bóc tách dữ liệu linh hoạt:
            // 1. Nếu dùng axios thuần: response.data.data
            // 2. Nếu axiosInstance đã bóc sẵn data: response.data
            const result = response.data?.data || response.data || [];
            
            console.log("LMS_DEBUG: Extracted Data for Redux:", result);
            return result;
        } catch (error) {
            console.error("LMS_DEBUG: API Error:", error);
            return rejectWithValue(
                error.response?.data?.message || "Failed to fetch study schedule"
            );
        }
    }
);

/**
 * 🛠️ SLICE: Management for student schedule state
 */
const studentScheduleSlice = createSlice({
    name: 'studentSchedule',
    initialState: { 
        schedule: [], // Khởi tạo mảng rỗng để không bị lỗi .length
        loading: false, 
        error: null 
    },
    reducers: {
        // Reset state khi Logout
        clearSchedule: (state) => {
            state.schedule = [];
            state.error = null;
            state.loading = false;
        }
    },
    extraReducers: (builder) => {
        builder
            // Bắt đầu gọi API
            .addCase(fetchStudentScheduleAction.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            // Gọi API thành công
            .addCase(fetchStudentScheduleAction.fulfilled, (state, action) => {
                console.log("LMS_DEBUG: Redux Fulfilled Payload:", action.payload);
                state.loading = false;
                // Đảm bảo schedule luôn là mảng, kể cả khi Backend trả về null/undefined
                state.schedule = Array.isArray(action.payload) ? action.payload : [];
            })
            // Gọi API thất bại
            .addCase(fetchStudentScheduleAction.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.schedule = []; // Reset về rỗng để UI không bị crash
            });
    }
});

export const { clearSchedule } = studentScheduleSlice.actions;
export default studentScheduleSlice.reducer;