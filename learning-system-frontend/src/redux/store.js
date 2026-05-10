import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import courseReducer from './slices/courseSlice';
import classRoomReducer from './slices/classRoomSlice';
import courseLessonReducer from './slices/courseLessonSlice';
import chatReducer from './slices/chatSlice';
import chatbotReducer from "./slices/chatbotSlice";
import teacherScheduleReducer from './slices/teacherScheduleSlice';
import attendanceReducer from './slices/attendanceSlice';
import chatRoomReducer from './slices/chatRoomSlice';
import materialReducer from './slices/materialSlice'; 
import examsReducer from "./slices/examSlice";
import questionReducer from './slices/questionSlice'; 
import studentClassReducer from './slices/studentClassSlice';
import studentScheduleReducer from './slices/studentScheduleSlice';
import shoppingReducer from './slices/shoppingSlice';

const store = configureStore({
  reducer: {
    courseLesson: courseLessonReducer,
    course: courseReducer,
    auth: authReducer,
    classRoom: classRoomReducer,
    chat: chatReducer,
    chatbot: chatbotReducer,
    teacherSchedule: teacherScheduleReducer,
    attendance: attendanceReducer,
    chatRoom: chatRoomReducer, 
    material: materialReducer,
    exams: examsReducer,
    question: questionReducer,
    studentClass: studentClassReducer,
    studentSchedule: studentScheduleReducer,
    shopping: shoppingReducer,
  },
  middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

export default store;