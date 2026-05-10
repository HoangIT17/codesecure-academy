// services/chatService.js
import axios from 'axios';

const chatService = {
    askGemini: async (question, role) => {
        try {
            const response = await axios.post('http://localhost:8080/v1/chatbot/ask', { 
                question: question, 
                role: role || "STUDENT" 
            });

            return response.data.answer; 
        } catch (error) {
            console.error("Error in chatService:", error);
            throw error;
        }
    }
};

export default chatService;