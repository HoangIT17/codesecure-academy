import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { studentService } from '../../services/studentService';

// --- ASYNC THUNK ---
// TRONG CẢ 2 FILE SLICE (Class và Schedule)
export const fetchJoinedClassesAction = createAsyncThunk(
    'studentClass/fetchJoined',
    async (_, { rejectWithValue }) => {
        try {
            const response = await studentService.getJoinedClasses();
            
            // 🌟 CÁCH FIX: Log thử response ra trước
            console.log("Full Response from Service:", response);

            // Nếu response đã là { status, message, data }, thì chỉ cần return response.data
            // ĐỪNG return response.data.data nếu axiosInstance đã bóc sẵn một lớp data rồi
            return response.data || []; 
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);
// --- SLICE ---
const studentClassSlice = createSlice({
    name: 'studentClass',
    initialState: { 
        classes: [], 
        loading: false, 
        error: null 
    },
    reducers: {
        clearClasses: (state) => {
            state.classes = [];
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchJoinedClassesAction.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchJoinedClassesAction.fulfilled, (state, action) => {
                console.log("🔥 CHECK PAYLOAD CLASSES:", action.payload); // Thêm dòng này
                state.loading = false;
                state.classes = action.payload || [];
            })
            .addCase(fetchJoinedClassesAction.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.classes = []; // Prevent UI crash by resetting to empty array
            });
    }
});

export const { clearClasses } = studentClassSlice.actions;
export default studentClassSlice.reducer;