import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import shoppingService from '../../services/shoppingService';

// 🌟 1. Thunk: Tải danh sách khóa học ở Store (Học viên chưa mua)
export const fetchShopCoursesAction = createAsyncThunk(
    'shopping/fetchCourses',
    async (studentId, { rejectWithValue }) => {
        try {
            const response = await shoppingService.getAvailableCourses(studentId);
            
            // 🌟 FIX ĐÂY NÀY: Kiểm tra kỹ xem mảng thực sự nằm ở đâu
            const responseData = response.data;
            
            // Nếu API trả về { status: 200, data: [...] }
            if (responseData && Array.isArray(responseData.data)) {
                return responseData.data;
            } 
            // Nếu API trả về thẳng mảng [...]
            else if (Array.isArray(responseData)) {
                return responseData;
            }
            
            return []; // Trả về mảng rỗng nếu không tìm thấy gì
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Error fetching courses");
        }
    }
);

// 🌟 2. Thunk: Thực hiện lệnh mua để lấy Link VNPay
// 🌟 2. Thunk: Thực hiện lệnh mua để lấy Link VNPay
export const buyCourseAction = createAsyncThunk(
    'shopping/buyCourse',
    async ({ courseId, studentId }, { rejectWithValue }) => {
        try {
            const response = await shoppingService.initiatePayment(courseId, studentId);
            
            // Lấy cục dữ liệu trả về
            const responseData = response.data;

            // 🌟 FIX ĐÂY NÈ: Bóc tách dữ liệu an toàn
            // Trường hợp 1: Nếu JSON bọc trong data { data: { paymentUrl: "..." } }
            if (responseData && responseData.data && responseData.data.paymentUrl) {
                return responseData.data.paymentUrl;
            } 
            // Trường hợp 2: Nếu JSON không bọc data { paymentUrl: "..." }
            else if (responseData && responseData.paymentUrl) {
                return responseData.paymentUrl;
            }
            
            // Nếu không tìm thấy link thì tự động ném lỗi để nhảy vào catch
            throw new Error("Not found payment URL in response");
            
        } catch (error) {
            // Log lỗi ra console để dễ nhìn (bạn có thể F12 xem lỗi thật sự là gì)
            console.error("Error buying course:", error);
            return rejectWithValue(error.response?.data?.message || "Transaction failed! Please try again.");
        }
    }
);

const shoppingSlice = createSlice({
    name: 'shopping',
    initialState: {
        courses: [],
        paymentUrl: null, // Link VNPay sẽ nằm ở đây
        loading: false,
        payLoading: false, // Trạng thái riêng khi đang đợi link thanh toán
        error: null
    },
    reducers: {
        // Reset link thanh toán sau khi đã redirect để tránh lặp lại
        clearPaymentState: (state) => {
            state.paymentUrl = null;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Xử lý Lấy danh sách khóa học
            .addCase(fetchShopCoursesAction.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchShopCoursesAction.fulfilled, (state, action) => {
                state.loading = false;
                state.courses = action.payload;
            })
            .addCase(fetchShopCoursesAction.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Xử lý Khi bấm nút Mua (VNPay)
            .addCase(buyCourseAction.pending, (state) => {
                state.payLoading = true;
            })
            .addCase(buyCourseAction.fulfilled, (state, action) => {
                state.payLoading = false;
                state.paymentUrl = action.payload; // Nhận link thành công
            })
            .addCase(buyCourseAction.rejected, (state, action) => {
                state.payLoading = false;
                state.error = action.payload;
            });
    }
});

export const { clearPaymentState } = shoppingSlice.actions;
export default shoppingSlice.reducer;