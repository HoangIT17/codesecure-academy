import api from "./axiosInstance";

const chatbotAdminService = {
    // 1. Lấy toàn bộ kiến thức đã nạp
    getAllKnowledge: (keyword) => {
    // Nếu có keyword thì thêm param ?keyword=..., nếu không thì thôi
    const url = keyword 
        ? `/admin/chatbot/knowledge?keyword=${encodeURIComponent(keyword)}` 
        : `/admin/chatbot/knowledge`;
    return api.get(url);
    },

    // 2. Nạp kiến thức mới (Câu hỏi + Trả lời)
    trainBot: (data) => api.post("/admin/chatbot/train", data),

    // 3. Xóa một câu kiến thức
    deleteKnowledge: (id) => api.delete(`/admin/chatbot/knowledge/${id}`),

    //4. Lấy chi tiết một câu kiến thức 
    getDetails: (id) => api.get(`/admin/chatbot/knowledge/${id}`),

    //5. Cập nhật một câu kiến thức
    updateKnowledge: (id, data) => api.put(`/admin/chatbot/knowledge/${id}`, data),
};

export default chatbotAdminService;