// 1. IMPORT CÁI TRẠM KIỂM SOÁT CỦA ANH EM MÌNH VÀO (Nhớ chỉnh lại đường dẫn cho đúng thư mục)
import axiosInstance from '../services/axiosInstance'; 

const scheduleTeacherService = {
    getMySchedules: async () => {
        try {
            // 2. CHỈ CẦN GỌI ĐÚNG ENDPOINT (Vì baseURL đã cấu hình trong axiosInstance rồi)
            // Không cần tự móc Token ra truyền vào Header nữa, Interceptor sẽ lo việc đó!
            const response = await axiosInstance.get('/teacher/schedules/my-schedules');
            
            // 3. Trả về thẳng response (Vì trong axiosInstance mình đã return response.data rồi)
            return response; 
        } catch (error) {
            console.error("Error fetching teacher schedules:", error);
            throw error;
        }
    }
};

export default scheduleTeacherService;