import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import chatbotAdminService from "../../services/chatbotAdminService";

// Các Async Thunks
// 1. Sửa hàm fetchKnowledge
export const fetchKnowledge = createAsyncThunk(
    "chatbot/fetchKnowledge",
    async (keyword = "", thunkAPI) => { // Nhận keyword ở đây, mặc định là rỗng
        try {
        // Truyền keyword vào query string của API
        const response = await chatbotAdminService.getAllKnowledge(keyword);
        return response.data; // Trả về danh sách đã lọc từ Backend
        } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
        }
    }
);

// 2. Sửa hàm trainChatbot
export const trainChatbot = createAsyncThunk("chatbot/train", async (payload, thunkAPI) => {
    try {
        const response = await chatbotAdminService.trainBot(payload);
        // 👉 CHỈ LẤY response.data LÀ ĐỦ
        return response.data; 
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
});

export const deleteKnowledge = createAsyncThunk("chatbot/delete", async (id, thunkAPI) => {
    try {
        await chatbotAdminService.deleteKnowledge(id);
        return id; // Trả về ID để xóa khỏi state
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data);
    }
});

export const fetchKnowledgeDetails = createAsyncThunk("chatbot/fetchDetails", async (id, thunkAPI) => {
    try {
        const response = await chatbotAdminService.getDetails(id);
        return response.data; // Trả về object knowledge
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
});

export const updateKnowledge = createAsyncThunk("chatbot/update", async ({ id, data }, thunkAPI) => {
    try {
        const response = await chatbotAdminService.updateKnowledge(id, data);
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
});

// Slice
const chatbotSlice = createSlice({
    name: "chatbot",
    initialState: {
        knowledgeList: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
        // Fetch Knowledge
        .addCase(fetchKnowledge.pending, (state) => { state.loading = true; })
        .addCase(fetchKnowledge.fulfilled, (state, action) => {
            state.loading = false;
            state.knowledgeList = action.payload;
        })
        .addCase(fetchKnowledge.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })
        // Train Chatbot
        .addCase(trainChatbot.fulfilled, (state, action) => {
            state.knowledgeList.push(action.payload); // Thêm data mới vào cuối mảng
        })
        // Delete Knowledge
        .addCase(deleteKnowledge.fulfilled, (state, action) => {
            // Lọc bỏ ID vừa xóa
            state.knowledgeList = state.knowledgeList.filter(item => item.id !== action.payload);
        });
    },
});

export default chatbotSlice.reducer;