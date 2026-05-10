import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PublicRoute from "./PublicRoute";
import PrivateRoute from "./PrivateRoute";
import RoleRoute from "./RoleRoute";

// Enums & Constants
import Role from "../enums/Role";
import routePaths from "../constants/routePaths";

// Auth Pages
import LoginPage from "../pages/auth/LoginPage";
import FirstLoginPage from "../pages/auth/FirstLoginPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "../pages/auth/ResetPasswordPage";
import ChangePasswordPage from "../pages/auth/ChangePasswordPage";

// Layouts
import AdminLayout from "../layouts/AdminLayout";
import TeacherLayout from "../layouts/TeacherLayout";
import StudentLayout from "../layouts/StudentLayout";

// Admin Portal Pages
import UserListPage from "../pages/admin/user-management/UserListPage";
import UserCreatePage from "../pages/admin/user-management/UserCreatePage";
import UserDetailsPage from "../pages/admin/user-management/UserDetailsPage";
import UserEditPage from "../pages/admin/user-management/UserEditPage";
import CourseListPage from "../pages/admin/course-management/CourseListPage";
import CourseCreatePage from "../pages/admin/course-management/CourseCreatePage";
import CourseEditPage from "../pages/admin/course-management/CourseEditPage";
import CourseDetailsPage from "../pages/admin/course-management/CourseDetailsPage";
import ClassRoomListPage from "../pages/admin/classroom-management/ClassRoomListPage";
import ClassRoomCreatePage from "../pages/admin/classroom-management/ClassRoomCreatePage";
import ClassRoomEditPage from "../pages/admin/classroom-management/ClassRoomEditPage";
import ClassRoomDetailsPage from "../pages/admin/classroom-management/ClassRoomDetailsPage";
import LessonManagement from "../pages/admin/lesson-management/LessonManagement";
import LessonDetails from "../pages/admin/lesson-management/LessonDetails";
import CreateLesson from "../pages/admin/lesson-management/CreateLesson";
import EditLesson from "../pages/admin/lesson-management/EditLesson";
import ChatbotManagement from "../pages/admin/chatbot-management/ChatbotManagement";
import ChatbotDetailsPage from "../pages/admin/chatbot-management/ChatbotDetailsPage";
import ChatbotEditPage from "../pages/admin/chatbot-management/ChatbotEditPage";
import DashboardPage from "../pages/admin/dashboard/DashboardPage";

// Teacher Portal Pages
import ScheduleManagement from "../pages/teacher/schedule-management/ScheduleManagement";
import TeacherClassList from "../pages/teacher/class-list/TeacherClassList";
import AttendanceManagement from '../pages/teacher/attendance-management/AttendanceManagement';
import TeacherChatPage from '../pages/teacher/chat-room/ChatRoomPage';
import TeacherDashboard from "../pages/teacher/dashboard/TeacherDashboard";
import MaterialManagement from "../pages/teacher/material-management/MaterialManagement";
import QuestionManagement from '../pages/teacher/question-management/QuestionManagement';
import ExamManagement from '../pages/teacher/exam-management/ExamManagement';

// Student Portal Pages
import StudentDashboard from "../pages/student/dashboard/StudentDashboard";
import StudentChatPage from '../pages/student/chat-room/ChatRoomPage';
import JoinedClassList from '../pages/student/class-room/JoinedClassList';
import ScheduleTable from '../pages/student/schedule/ScheduleTable';

// PAYMENT & SHOPPING

import ShoppingPage from '../pages/student/shoppping/ShoppingPage';
import PaymentResult from '../pages/student/shoppping/PaymentResult';

// Helper Component
const Placeholder = ({ title }) => (
  <div className="p-6 bg-white rounded-xl shadow">{title} Content</div>
);

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- 1. PUBLIC GROUP --- */}
        <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
        <Route path="/forgot-password" element={<PublicRoute><ForgotPasswordPage /></PublicRoute>} />
        <Route path="/reset-password" element={<PublicRoute><ResetPasswordPage /></PublicRoute>} />

        {/* --- 2. SHARED PRIVATE GROUP --- */}
        <Route element={<PrivateRoute />}>
          <Route path="/first-login" element={<FirstLoginPage />} />
          <Route path="/change-password" element={<ChangePasswordPage />} />
          <Route path="/unauthorized" element={<Placeholder title="403 - Unauthorized Access" />} />
        </Route>

        {/* --- 3. ADMIN PORTAL --- */}
        <Route
          path="/admin"
          element={
            <RoleRoute allowedRoles={[Role.ADMIN]}>
              <AdminLayout />
            </RoleRoute>
          }
        >
          <Route index element={<Navigate to={routePaths.ADMIN_DASHBOARD} replace />} />
          <Route path={routePaths.ADMIN_DASHBOARD} element={<DashboardPage />} />

          {/* User Management */}
          <Route path={routePaths.ADMIN_USERS}>
            <Route index element={<UserListPage />} />
            <Route path="create" element={<UserCreatePage />} />
            <Route path=":id" element={<UserDetailsPage />} />
            <Route path="edit/:id" element={<UserEditPage />} />
          </Route>

          {/* Course Management */}
          <Route path={routePaths.ADMIN_COURSES}>
            <Route index element={<CourseListPage />} />
            <Route path="new" element={<CourseCreatePage />} />
            <Route path="edit/:id" element={<CourseEditPage />} />
            <Route path=":id" element={<CourseDetailsPage />} />
            <Route path=":courseId/lessons">
              <Route index element={<LessonManagement />} />
              <Route path="create" element={<CreateLesson />} />
              <Route path="edit/:lessonId" element={<EditLesson />} />
              <Route path="details/:lessonId" element={<LessonDetails />} />
            </Route>
          </Route>

          {/* Classroom Management */}
          <Route path={routePaths.ADMIN_CLASSROOMS}>
            <Route index element={<ClassRoomListPage />} />
            <Route path="new" element={<ClassRoomCreatePage />} />
            <Route path="edit/:id" element={<ClassRoomEditPage />} />
            <Route path=":id" element={<ClassRoomDetailsPage />} />
          </Route>

          {/* Chatbot Management */}
          <Route path="chatbot">
            <Route index element={<ChatbotManagement />} />
            <Route path=":id" element={<ChatbotDetailsPage />} />
            <Route path="edit/:id" element={<ChatbotEditPage />} />
          </Route>
        </Route>

        {/* --- 4. TEACHER PORTAL --- */}
        <Route
          path="/teacher"
          element={
            <RoleRoute allowedRoles={[Role.TEACHER]}>
              <TeacherLayout />
            </RoleRoute>
          }
        >
          <Route index element={<Navigate to={routePaths.TEACHER_DASHBOARD} replace />} />
          <Route path={routePaths.TEACHER_DASHBOARD} element={<TeacherDashboard />} />
          <Route path="schedule-management" element={<ScheduleManagement />} />
          <Route path="classes" element={<TeacherClassList />} />
          <Route path="attendance" element={<AttendanceManagement />} />
          <Route path="materials" element={<MaterialManagement />} />
          <Route path="chat-room" element={<TeacherChatPage />} />
          <Route path="exams" element={<ExamManagement />} />
          <Route path="questions" element={<QuestionManagement />} />
        </Route>

      {/* --- 5. STUDENT PORTAL --- */}
      <Route
        path="/student"
        element={
          <RoleRoute allowedRoles={[Role.STUDENT]}>
            <StudentLayout />
          </RoleRoute>
        }
      >
        {/* Tự động chuyển hướng vào Dashboard */}
        <Route index element={<Navigate to={routePaths.STUDENT_DASHBOARD} replace />} />
        
        <Route path={routePaths.STUDENT_DASHBOARD} element={<StudentDashboard />} />
        <Route path={routePaths.STUDENT_COURSES} element={<JoinedClassList />} />
        <Route path="my-schedule" element={<ScheduleTable />} />
        <Route path="chat-room" element={<StudentChatPage />} />

        {/* 🌟 7. MUA SẮM KHÓA HỌC (MARKETPLACE) */}
        {/* Học viên vào đây để lướt xem các khóa học chưa mua */}
        <Route path="marketplace" element={<ShoppingPage />} />

        {/* 🌟 8. KẾT QUẢ THANH TOÁN (VNPAY CALLBACK) */}
        {/* Route này để hứng kết quả khi VNPay nhảy về */}
        {/* URL thực tế sẽ là: /student/vnpay-callback */}
        <Route path="vnpay-callback" element={<PaymentResult />} />

        {/* 9. Chi tiết khóa học trước khi mua (Nếu cần) */}
        {/* <Route path="marketplace/:courseId" element={<CourseDetailView />} /> */}
      </Route>
        {/* --- 6. DEFAULT REDIRECT --- */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;