import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import attendanceService from '../../services/attendanceService';

/**
 * Async thunk to fetch attendance data from Backend
 * @param {Object} param - contains scheduleId and date
 */
export const fetchAttendance = createAsyncThunk(
    'attendance/fetchAttendance',
    async ({ scheduleId, date }, { rejectWithValue }) => {
        try {
            const response = await attendanceService.getAttendanceHistory(scheduleId, date);
            // Returns data.data based on your API structure (the list of students)
            return response.data; 
        } catch (error) {
            return rejectWithValue(error.response?.data || "Something went wrong");
        }
    }
);

const attendanceSlice = createSlice({
    name: 'attendance',
    initialState: {
        students: [],
        loading: false,
        error: null,
    },
    reducers: {
        /**
         * Update the status or note of a student in the local UI state
         */
        updateLocalStatus: (state, action) => {
            const { studentId, status, note } = action.payload;
            const index = state.students.findIndex(s => s.studentId === studentId);
            if (index !== -1) {
                if (status) state.students[index].status = status;
                if (note !== undefined) state.students[index].note = note;
            }
        },

        /**
         * Reset the attendance state when leaving the page or changing classes
         */
        clearAttendance: (state) => {
            state.students = [];
            state.loading = false;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Handle Fetch Pending
            .addCase(fetchAttendance.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            // Handle Fetch Success
            .addCase(fetchAttendance.fulfilled, (state, action) => {
                state.loading = false;
                // Mapping the data to ensure no null values reach the UI
                state.students = action.payload.map(s => ({
                    ...s,
                    status: s.status || 'PRESENT', // Default to PRESENT if null
                    note: s.note || ''
                }));
            })
            // Handle Fetch Error
            .addCase(fetchAttendance.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

// EXPORT ALL ACTIONS
export const { updateLocalStatus, clearAttendance } = attendanceSlice.actions;

// EXPORT REDUCER
export default attendanceSlice.reducer;