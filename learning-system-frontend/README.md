# Tạo project

npm create vite@latest learning-system-frontend -- --template react

# Di chuyển vào folder

cd learning-system-frontend

# Cài dependencies cơ bản

npm install

# Cài thêm các thư viện cần thiết

npm install axios
npm install react-router-dom
npm install redux @reduxjs/toolkit react-redux
npm install @stomp/stompjs sockjs-client
npm install jwt-decode
npm install react-hot-toast
npm install react-hook-form
npm install yup @hookform/resolvers
npm install qrcode.react
npm install chart.js react-chartjs-2
npm install dayjs
npm install antd

```

---

## BƯỚC 2: CẤU TRÚC THƯ MỤC ĐẦY ĐỦ
```

codesecure-academy-fe/
│
├── public/
│ └── favicon.ico
│
├── src/
│ │
│ ├── assets/
│ │ ├── images/
│ │ └── icons/
│ │
│ ├── components/
│ │ ├── common/
│ │ │ ├── BaseButton.jsx
│ │ │ ├── BaseInput.jsx
│ │ │ ├── BaseTable.jsx
│ │ │ ├── BasePagination.jsx
│ │ │ ├── BaseModal.jsx
│ │ │ ├── BaseSelect.jsx
│ │ │ ├── BaseLoading.jsx
│ │ │ └── BaseCard.jsx
│ │ │
│ │ └── specific/
│ │ ├── ExamTimer.jsx
│ │ ├── ViolationWarning.jsx
│ │ ├── QrCodeViewer.jsx
│ │ ├── ChatBox.jsx
│ │ ├── ForumThread.jsx
│ │ └── PaymentStatus.jsx
│ │
│ ├── layouts/
│ │ ├── MainLayout.jsx → layout chính (header, sidebar, footer)
│ │ ├── AdminLayout.jsx → layout cho admin
│ │ ├── AuthLayout.jsx → layout login/first login
│ │ └── ExamLayout.jsx → layout fullscreen khi thi
│ │
│ ├── pages/
│ │ │
│ │ ├── auth/
│ │ │ ├── LoginPage.jsx
│ │ │ └── FirstLoginPage.jsx
│ │ │
│ │ ├── admin/
│ │ │ ├── dashboard/
│ │ │ │ └── DashboardPage.jsx
│ │ │ ├── user/
│ │ │ │ ├── UserListPage.jsx
│ │ │ │ ├── UserCreatePage.jsx
│ │ │ │ └── UserDetailPage.jsx
│ │ │ ├── course/
│ │ │ │ ├── CourseListPage.jsx
│ │ │ │ └── CourseDetailPage.jsx
│ │ │ ├── payment/
│ │ │ │ └── PaymentListPage.jsx
│ │ │ ├── certificate/
│ │ │ │ └── CertificateListPage.jsx
│ │ │ └── report/
│ │ │ └── ReportPage.jsx
│ │ │
│ │ ├── teacher/
│ │ │ ├── dashboard/
│ │ │ │ └── TeacherDashboardPage.jsx
│ │ │ ├── course/
│ │ │ │ ├── MyCourseListPage.jsx
│ │ │ │ └── CourseDetailPage.jsx
│ │ │ ├── classroom/
│ │ │ │ ├── ClassRoomListPage.jsx
│ │ │ │ └── ClassRoomDetailPage.jsx
│ │ │ ├── lesson/
│ │ │ │ ├── LessonListPage.jsx
│ │ │ │ └── LessonDetailPage.jsx
│ │ │ ├── exam/
│ │ │ │ ├── ExamListPage.jsx
│ │ │ │ ├── ExamCreatePage.jsx
│ │ │ │ └── ExamResultPage.jsx
│ │ │ ├── attendance/
│ │ │ │ └── AttendancePage.jsx
│ │ │ └── report/
│ │ │ └── TeacherReportPage.jsx
│ │ │
│ │ └── student/
│ │ ├── dashboard/
│ │ │ └── StudentDashboardPage.jsx
│ │ ├── course/
│ │ │ ├── CourseListPage.jsx
│ │ │ └── CourseDetailPage.jsx
│ │ ├── lesson/
│ │ │ └── LessonPage.jsx
│ │ ├── exam/
│ │ │ ├── ExamPage.jsx → fullscreen + lockdown
│ │ │ └── ExamResultPage.jsx
│ │ ├── payment/
│ │ │ ├── PaymentPage.jsx
│ │ │ └── PaymentReturnPage.jsx → VNPay callback
│ │ ├── certificate/
│ │ │ └── CertificatePage.jsx
│ │ ├── attendance/
│ │ │ └── MyAttendancePage.jsx
│ │ ├── chat/
│ │ │ └── ChatPage.jsx
│ │ ├── forum/
│ │ │ ├── ForumPage.jsx
│ │ │ └── ForumDetailPage.jsx
│ │ └── report/
│ │ └── StudentReportPage.jsx
│ │
│ ├── redux/
│ │ ├── store.js
│ │ └── slices/
│ │ ├── authSlice.js → lưu user info, token
│ │ ├── courseSlice.js
│ │ ├── examSlice.js
│ │ └── chatSlice.js
│ │
│ ├── services/
│ │ ├── axiosInstance.js → cấu hình axios + interceptor
│ │ ├── authService.js → login, logout, refresh token
│ │ ├── userService.js
│ │ ├── courseService.js
│ │ ├── classRoomService.js
│ │ ├── lessonService.js
│ │ ├── examService.js
│ │ ├── attemptService.js
│ │ ├── paymentService.js
│ │ ├── certificateService.js
│ │ ├── attendanceService.js
│ │ ├── chatService.js
│ │ ├── forumService.js
│ │ └── reportService.js
│ │
│ ├── hooks/
│ │ ├── useAuth.js → lấy thông tin user từ redux
│ │ ├── useBrowserLockdown.js → xử lý tab switch, fullscreen
│ │ ├── useWebSocket.js → kết nối STOMP WebSocket
│ │ ├── useViolation.js → theo dõi và xử lý violation
│ │ └── usePagination.js → xử lý phân trang
│ │
│ ├── routes/
│ │ ├── AppRoutes.jsx → định nghĩa toàn bộ routes
│ │ ├── PrivateRoute.jsx → bảo vệ route cần đăng nhập
│ │ ├── RoleRoute.jsx → bảo vệ route theo role
│ │ └── PublicRoute.jsx → route công khai
│ │
│ ├── constants/
│ │ ├── apiEndpoints.js → định nghĩa tất cả API URL
│ │ ├── routePaths.js → định nghĩa tất cả route path
│ │ └── appConstants.js → các hằng số chung
│ │
│ ├── utils/
│ │ ├── tokenUtils.js → lưu/lấy/xóa token localStorage
│ │ ├── formatUtils.js → format date, currency, số
│ │ ├── validationUtils.js → các schema validate yup
│ │ └── roleUtils.js → kiểm tra quyền theo role
│ │
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css
│
├── .env → biến môi trường
├── .env.development
├── .env.production
├── .gitignore
├── vite.config.js
└── package.json
