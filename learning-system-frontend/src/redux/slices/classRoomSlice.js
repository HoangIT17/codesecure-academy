import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import classRoomService from '../../services/classRoomService';

export const fetchAllClassRooms = createAsyncThunk(
    'classRoom/fetchAll',
    async (params, { rejectWithValue }) => {
        try {
            const response = await classRoomService.getAll(params);
            return response.data; 
        } catch (error) {
            return rejectWithValue(error.response?.data);
        }
    }
);

const classRoomSlice = createSlice({
    name: 'classRoom',
    initialState: {
        classRooms: [],
        loading: false,
        pagination: {
            current: 1,
            pageSize: 10,
            total: 0
        },
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAllClassRooms.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAllClassRooms.fulfilled, (state, action) => {
                state.loading = false;
                
                // Dựa trên JSON của Hoàng: 
                // action.payload là cục to nhất { status: 200, data: {...} }
                // Cần bóc tiếp payload.data để lấy cái Page object
                const result = action.payload;

                if (result && result.data && Array.isArray(result.data.content)) {
                    // Đổ 3 cái lớp học vào đây
                    state.classRooms = result.data.content; 
                    state.pagination.total = result.data.totalElements || 0;
                    state.pagination.current = (result.data.number || 0) + 1;
                } else {
                    // Nếu cấu trúc khác đi, thử bóc trực tiếp payload.content
                    state.classRooms = action.payload?.content || [];
                }
            })
            .addCase(fetchAllClassRooms.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || "Error connecting to server";
            });
    }
});

export default classRoomSlice.reducer;