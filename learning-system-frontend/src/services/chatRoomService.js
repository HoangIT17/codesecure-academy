import axiosClient from "./axiosInstance";

const chatRoomService = {
    getChatHistory: async (classId, page = 0, size = 50) => {
        try {  
            const response = await axiosClient.get(`/chat/${classId}/history`, {
                params: { page, size }
            });
            
            return response.data; 
        } catch (error) {
            console.error("LMS_LOG: Chat history loading error:", error);
            throw error;
        }
    }
};

export default chatRoomService;