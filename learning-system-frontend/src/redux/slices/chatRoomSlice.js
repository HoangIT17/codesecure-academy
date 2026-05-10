import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import chatService from '../../services/chatRoomService';

// Thunk: Load chat history from REST API
export const fetchChatRoomHistory = createAsyncThunk(
    'chatRoom/fetchHistory',
    async ({ classId, page = 0, size = 50 }, thunkAPI) => {
        
        try {
            
            const response = await chatService.getChatHistory(classId, page, size);
            
            
            const history = response?.data?.data?.content || response?.data?.content || response?.content || [];
            return history.length > 0 ? [...history].reverse() : [];
        } catch (error) {
            console.error("Error:", error);
            return thunkAPI.rejectWithValue("Failed to load chat history");
        }
    }
);

const chatRoomSlice = createSlice({
    name: 'chatRoom',
    initialState: {
        messages: [],
        isConnected: false,
        loading: false,
    },
    reducers: {
        addRoomMessage: (state, action) => {
            const payload = action.payload;
            
            if (!payload.createdAt) {
                payload.createdAt = new Date().toISOString();
            }
            
            state.messages.push(payload);
        },
        setRoomConnectionStatus: (state, action) => {
            state.isConnected = action.payload;
        },
        clearRoomMessages: (state) => {
            state.messages = [];
            state.isConnected = false;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchChatRoomHistory.pending, (state) => { 
                state.loading = true; 
            })
            .addCase(fetchChatRoomHistory.fulfilled, (state, action) => {
                state.loading = false;
                state.messages = action.payload; // Payload lúc này chính là mảng tin nhắn đã được bóc tách ở Thunk
            })
            .addCase(fetchChatRoomHistory.rejected, (state) => { 
                state.loading = false; 
            });
    }
});

export const { addRoomMessage, setRoomConnectionStatus, clearRoomMessages } = chatRoomSlice.actions;
export default chatRoomSlice.reducer;