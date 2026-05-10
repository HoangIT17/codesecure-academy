import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateLocalStatus } from "../../../../redux/slices/attendanceSlice";

// Nhận prop isEditing từ component cha
const AttendanceTable = ({ isEditing }) => { 
    const { students } = useSelector((state) => state.attendance);
    const dispatch = useDispatch();

    if (students.length === 0) {
        return (
            <div className="text-center p-5 bg-white rounded-3 shadow-sm mt-3" style={{ border: '2px dashed #dee2e6' }}>
                <i className="bi bi-inbox text-muted mb-2 d-block" style={{ fontSize: '3.5rem' }}></i>
                <h5 className="fw-bold text-secondary">No students found in this class</h5>
                <p className="text-muted mb-0">It looks like there are no students enrolled in this session yet.</p>
            </div>
        );
    }

    return (
        <div className="table-responsive rounded-3 shadow-sm bg-white">
            <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                    <tr>
                        <th className="border-0 p-3">Student Code</th>
                        <th className="border-0 p-3">Full Name</th>
                        <th className="border-0 p-3 text-center">Attendance Status</th>
                        <th className="border-0 p-3">Note</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((s) => (
                        <tr key={s.studentId}>
                            <td className="p-3 fw-bold text-primary text-uppercase">{s.studentCode || 'PENDING'}</td>
                            <td className="p-3 fw-medium">{s.studentName}</td>
                            
                            {/* --- CỘT TRẠNG THÁI --- */}
                            <td className="p-3 text-center">
                                {!isEditing ? (
                                    // CHẾ ĐỘ XEM: Hiển thị Badge màu sắc
                                    <span className={`badge px-3 py-2 rounded-pill ${s.status === 'PRESENT' ? 'bg-success' : s.status === 'ABSENT' ? 'bg-danger' : 'bg-warning text-dark'}`}>
                                        {s.status === 'PRESENT' ? 'Present' : s.status === 'ABSENT' ? 'Absent' : s.status === 'LATE' ? 'Late' : 'No Data'}
                                    </span>
                                ) : (
                                    // CHẾ ĐỘ SỬA: Hiển thị Nút chọn
                                    <div className="btn-group shadow-sm" role="group">
                                        {[
                                            {v: 'PRESENT', l: 'Present', c: 'btn-outline-success'},
                                            {v: 'ABSENT', l: 'Absent', c: 'btn-outline-danger'},
                                            {v: 'LATE', l: 'Late', c: 'btn-outline-warning'}
                                        ].map(opt => (
                                            <React.Fragment key={opt.v}>
                                                <input 
                                                    type="radio" className="btn-check" 
                                                    name={`status-${s.studentId}`} id={`st-${s.studentId}-${opt.v}`}
                                                    checked={s.status === opt.v}
                                                    onChange={() => dispatch(updateLocalStatus({ studentId: s.studentId, status: opt.v }))}
                                                />
                                                <label className={`btn btn-sm ${opt.c} px-3`} htmlFor={`st-${s.studentId}-${opt.v}`}>
                                                    {opt.l}
                                                </label>
                                            </React.Fragment>
                                        ))}
                                    </div>
                                )}
                            </td>

                            {/* --- CỘT GHI CHÚ --- */}
                            <td className="p-3">
                                {!isEditing ? (
                                    // CHẾ ĐỘ XEM: Hiển thị chữ bình thường
                                    <span className="text-muted fst-italic">
                                        {s.note ? s.note : '-'}
                                    </span>
                                ) : (
                                    // CHẾ ĐỘ SỬA: Hiển thị ô nhập liệu
                                    <input 
                                        type="text" className="form-control form-control-sm border-0 bg-light" 
                                        placeholder="Note..." value={s.note || ''}
                                        onChange={(e) => dispatch(updateLocalStatus({ studentId: s.studentId, note: e.target.value }))}
                                    />
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AttendanceTable;