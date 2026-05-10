import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import examService from "../../services/examService";

// --- ACTIONS BẤT ĐỒNG BỘ ---

export const getExamDetailsAction = createAsyncThunk(
    "exams/getDetails",
    async (examId, { rejectWithValue }) => {
        try {
            const response = await examService.getDetails(examId);
            return response.data ? response.data : response; 
        } catch (error) {
            return rejectWithValue(error.response?.data || "Error fetching exam details");
        }
    }
);

export const getExamsAction = createAsyncThunk(
    "exams/getAll",
    async (params, { rejectWithValue }) => {
        try {
            const response = await examService.getAll(params);
            return response.data ? response.data : response; 
        } catch (error) {
            return rejectWithValue(error.response?.data || "Error fetching exams");
        }
    }
);

export const deleteExamAction = createAsyncThunk(
    "exams/delete",
    async (examId, { rejectWithValue }) => {
        try {
            await examService.delete(examId);
            return examId; 
        } catch (error) {
            return rejectWithValue(error.response?.data || "Error deleting exam");
        }
    }
);

// 🌟 THÊM MỚI: Action Tạo Đề Thi
export const createExamAction = createAsyncThunk(
    "exams/create",
    async ({ classId, data }, { rejectWithValue }) => {
        try {
            const response = await examService.create(classId, data);
            return response.data ? response.data : response;
        } catch (error) {
            return rejectWithValue(error.response?.data || "Error creating exam");
        }
    }
);

// 🌟 THÊM MỚI: Action Cập Nhật Đề Thi
export const updateExamAction = createAsyncThunk(
    "exams/update",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const response = await examService.update(id, data);
            return response.data ? response.data : response;
        } catch (error) {
            return rejectWithValue(error.response?.data || "Error updating exam");
        }
    }
);

// --- CẤU HÌNH SLICE ---
const examsSlice = createSlice({
    name: "exams",
    initialState: {
        list: [],
        pagination: {
            totalElements: 0,
            totalPages: 0,
            size: 10,
            number: 0
        },
        loading: false,
        error: null,
        examDetails: null, 
        detailsLoading: false, 
    },
    reducers: {
        resetExamStatus: (state) => {
            state.error = null;
            state.loading = false;
            state.detailsLoading = false;
        }
    },
    extraReducers: (builder) => {
        builder
            // GET ALL
            .addCase(getExamsAction.pending, (state) => { state.loading = true; })
            .addCase(getExamsAction.fulfilled, (state, action) => {
                state.loading = false;
                const pageData = action.payload; 
                if (pageData && pageData.content) {
                    state.list = pageData.content || [];
                    state.pagination = {
                        totalElements: pageData.totalElements || 0,
                        totalPages: pageData.totalPages || 0,
                        size: pageData.size || 10,
                        number: pageData.number || 0
                    };
                } else {
                    state.list = [];
                }
            })
            .addCase(getExamsAction.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Failed to fetch data";
            })

            // DELETE
            .addCase(deleteExamAction.fulfilled, (state, action) => {
                state.list = state.list.filter(exam => exam.id !== action.payload);
                state.pagination.totalElements -= 1;
            })

            // GET DETAILS
            .addCase(getExamDetailsAction.pending, (state) => {
                state.detailsLoading = true;
                state.error = null; 
            })
            .addCase(getExamDetailsAction.fulfilled, (state, action) => {
                state.detailsLoading = false;
                state.examDetails = action.payload; 
            })
            .addCase(getExamDetailsAction.rejected, (state, action) => {
                state.detailsLoading = false;
                state.error = action.payload?.message || "Failed to fetch exam details";
            });
            
            // Xử lý báo lỗi chung cho Create/Update nếu cần (thường xử lý ở component cho gọn)
    }
});

export const { resetExamStatus } = examsSlice.actions;
export default examsSlice.reducer;