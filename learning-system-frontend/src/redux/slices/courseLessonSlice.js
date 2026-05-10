import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import courseLessonService from '../../services/courseLessonService';

// Thunk để lấy danh sách bài học từ API
export const fetchLessonsByCourse = createAsyncThunk(
    'courseLesson/fetchAll',
    async (courseId, { rejectWithValue }) => {
        try {
            const response = await courseLessonService.getByCourseId(courseId);
            return response.data; // Trả về mảng lessons
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
);

const courseLessonSlice = createSlice({
    name: 'courseLesson',
    initialState: {
        lessons: [],
        currentLesson: null,
        loading: false,
        error: null,
        signature: null, // Lưu RSA Signature khi hoàn thành bài cuối
    },
    reducers: {
        setCurrentLesson: (state, action) => {
            state.currentLesson = action.payload;
        },
        clearSignature: (state) => {
            state.signature = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchLessonsByCourse.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchLessonsByCourse.fulfilled, (state, action) => {
                state.loading = false;
                state.lessons = action.payload;
            })
            .addCase(fetchLessonsByCourse.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { setCurrentLesson, clearSignature } = courseLessonSlice.actions;
export default courseLessonSlice.reducer;