import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import questionService from '../../services/questionService';
import Swal from 'sweetalert2';

// --- Async Thunks ---

// 1. Tải danh sách câu hỏi
export const fetchQuestions = createAsyncThunk(
    'questions/fetchAll',
    async (params, { rejectWithValue }) => {
        try {
            const response = await questionService.searchQuestions(params);
            
            // 🌟 LOGIC BÓC TÁCH DỮ LIỆU (FIX LỖI "NO MATCHING QUESTIONS")
            // Nếu axiosInstance của bạn đã bóc .data rồi, thì response chính là JSON của bạn
            // Cấu trúc JSON của bạn: { status: 200, data: [...] }
            const apiData = response.data; // Đây là cục JSON bạn vừa gửi
            const questionsArray = apiData.data || apiData; // Lấy mảng nằm trong key 'data'
            
            return Array.isArray(questionsArray) ? questionsArray : [];
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Failed to fetch questions");
        }
    }
);

// 2. Lưu câu hỏi (Thêm mới hoặc Cập nhật)
export const saveQuestion = createAsyncThunk(
    'questions/save',
    async ({ id, data }, { rejectWithValue }) => {
        try {
            let response;
            if (id) {
                response = await questionService.updateQuestion(id, data);
            } else {
                response = await questionService.addQuestion(data);
            }

            // 🌟 SỬA TẠI ĐÂY: 
            // Nếu response.data.data bị null, mình trả về một object có success: true
            // để Redux Toolkit không coi đây là một hành động thất bại (Rejected).
            return response.data.data || { success: true, id }; 
        } catch (error) {
            Swal.fire('Error!', error.response?.data?.message || 'Operation failed', 'error');
            return rejectWithValue(error.response?.data);
        }
    }
);

// 3. Xóa câu hỏi
export const removeQuestion = createAsyncThunk(
    'questions/delete',
    async (id, { rejectWithValue }) => {
        try {
            await questionService.deleteQuestion(id);
            return id; // Trả về ID để filter UI
        } catch (error) {
            Swal.fire('Error!', 'Could not delete question.', 'error');
            return rejectWithValue(error.response?.data);
        }
    }
);

export const fetchQuestionById = createAsyncThunk(
    'questions/fetchById',
    async (id, { rejectWithValue }) => {
        try {
            const response = await questionService.getQuestionById(id);
            return response.data.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Failed");
        }
    }
);

// --- Slice ---

const questionSlice = createSlice({
    name: 'questions',
    initialState: {
        list: [],
        loading: false,
        submitting: false,
        error: null
    },
    reducers: {
        resetQuestionState: (state) => {
            state.error = null;
            state.loading = false;
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch List
            .addCase(fetchQuestions.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchQuestions.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload; // Bây giờ list sẽ là mảng chuẩn
            })
            .addCase(fetchQuestions.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Save Question
            .addCase(saveQuestion.pending, (state) => {
                state.submitting = true;
            })
            .addCase(saveQuestion.fulfilled, (state) => {
                state.submitting = false;
            })
            .addCase(saveQuestion.rejected, (state) => {
                state.submitting = false;
            })

            // Delete Question (Xóa mềm trên UI)
            .addCase(removeQuestion.fulfilled, (state, action) => {
                state.list = state.list.filter(q => q.id !== action.payload);
            });
    }
});

export const { resetQuestionState } = questionSlice.actions;
export default questionSlice.reducer;