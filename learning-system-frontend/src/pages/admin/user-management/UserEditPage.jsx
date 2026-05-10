import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import userService from '../../../services/userService';
import { ArrowLeft, Save, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const UserEditPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { register, handleSubmit, setValue, formState: { errors } } = useForm();

    // 1. Load dữ liệu cũ lên Form
    useEffect(() => {
        const loadUserData = async () => {
            try {
                const res = await userService.getUserById(id);
                const user = res.data.data || res.data;
                
                // Đổ dữ liệu vào các ô Input
                setValue('fullName', user.fullName);
                setValue('email', user.email);
                setValue('role', user.role);
                setValue('status', user.status);
            } catch {
                toast.error("Failed to load user data");
                navigate('/admin/users');
            }
        };
        loadUserData();
    }, [id, setValue, navigate]);

    // 2. Hàm xử lý Update
    const onSubmit = async (data) => {
        try {
            // data ở đây là Object chứa {fullName, email, role, status...}
            await userService.updateUser(id, data);
            toast.success("User updated successfully! 🎉");
            navigate(`/admin/users`); // Sửa xong thì cho về trang Chi tiết xem kết quả
        } catch (error) {
            console.error("Update error:", error);
            toast.error("Could not update user. Check permissions!");
        }
    };

    return (
        <div className="container py-5">
            <div className="d-flex align-items-center gap-2 mb-4">
                <button onClick={() => navigate(-1)} className="btn btn-light">
                    <ArrowLeft size={18} /> Back
                </button>
                <h3 className="mb-0 fw-bold">Edit User Profile</h3>
            </div>

            <div className="card border-0 shadow-sm p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="row g-3">
                        {/* Full Name */}
                        <div className="col-md-6">
                            <label className="form-label fw-medium">Full Name</label>
                            <input 
                                type="text" 
                                className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                                {...register('fullName', { required: "Full name is required" })}
                            />
                            {errors.fullName && <div className="invalid-feedback">{errors.fullName.message}</div>}
                        </div>

                        {/* Email */}
                        <div className="col-md-6">
                            <label className="form-label fw-medium">Email </label>
                            <input type="email" className="form-control bg-light" {...register('email')} readOnly />
                        </div>

                        {/* Role Selection */}
                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-medium">Role</label>
                            <div className="position-relative">
                                <select 
                                    className="form-control pe-5 " 
                                    style={{ 
                                        appearance: 'none', // Ẩn mũi tên mặc định của hệ thống
                                        borderRadius: '8px',
                                        cursor: 'pointer'
                                    }}
                                    {...register('role')}
                                >
                                    <option value="ADMIN">ADMIN</option>
                                    <option value="TEACHER">TEACHER</option>
                                    <option value="STUDENT">STUDENT</option>
                                </select>
                                
                                {/* Icon mũi tên bên phải */}
                                <div 
                                    className="position-absolute top-50 end-0 translate-middle-y pe-3 text-muted" 
                                    style={{ pointerEvents: 'none' }}
                                >
                                    <i className="fa-solid fa-chevron-down"></i>
                                </div>
                            </div>
                        </div>

                        {/* Status Selection */}
                        <div className="col-md-6 mb-3">
                            <label className="form-label fw-medium">Status</label>
                            <div className="position-relative">
                                <select 
                                    className="form-control pe-5 " 
                                    style={{ 
                                        appearance: 'none', // Ẩn mũi tên mặc định của hệ thống
                                        borderRadius: '8px',
                                        cursor: 'pointer'
                                    }}
                                    {...register('status')}
                                >
                                    <option value="ACTIVE">ACTIVE</option>
                                    <option value="INACTIVE">INACTIVE</option>
                                    <option value="BANNED">BANNED</option>
                                </select>
                                
                                {/* Icon mũi tên bên phải (Giống hệt bên Role) */}
                                <div 
                                    className="position-absolute top-50 end-0 translate-middle-y pe-3 text-muted" 
                                    style={{ pointerEvents: 'none' }}
                                >
                                    <i className="fa-solid fa-chevron-down"></i>
                                </div>
                            </div>
                        </div>

                        {/* Phone */}
                        
                    </div>

                   <div className="mt-5 d-flex gap-3">
                    {/* Nút Save Changes - Chỉ để chữ, bỏ icon Save */}
                    <button 
                        type="submit" 
                        className="btn btn-primary px-4 py-2 fw-bold"
                        style={{ borderRadius: '8px' }}
                    >
                        Save Changes
                    </button>

                    {/* Nút Cancel - Chỉ để chữ, bỏ icon XCircle */}
                    <button 
                        type="button" 
                        className="btn btn-outline-danger px-4 py-2 fw-bold" 
                        style={{ borderRadius: '8px' }}
                        onClick={() => navigate(-1)}
                    >
                        Cancel
                    </button>
                </div>
                </form>
            </div>
        </div>
    );
};

export default UserEditPage;