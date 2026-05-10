import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userService } from '../../../services/userService';
import toast from 'react-hot-toast';

const UserCreatePage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [newUser, setNewUser] = useState({
        username: '',
        fullName: '',
        email: '',
        role: 'STUDENT'
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const loadingToast = toast.loading("Creating account and sending email...");
        setLoading(true);
        try {
            await userService.createUser(newUser);
            toast.success("Account created! Credentials sent to email.", { id: loadingToast });
            navigate('/admin/users'); 
        } catch (error) {
            const errorMsg = error.response?.data?.message || "Failed to create User";
            toast.error(errorMsg, { id: loadingToast });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid py-4">
            <div className="d-flex align-items-center mb-4">
                <button className="btn btn-outline-secondary me-3" onClick={() => navigate(-1)}>
                    <i className="fa-solid fa-arrow-left"></i> Back
                </button>
                <h3 className="mb-0">Add New User</h3>
            </div>

            <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                    <form onSubmit={handleSubmit}>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label fw-bold">Username</label>
                                <input 
                                    type="text" className="form-control" placeholder="Enter username"
                                    required value={newUser.username}
                                    onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-bold">Full Name</label>
                                <input 
                                    type="text" className="form-control" placeholder="Enter full name"
                                    required value={newUser.fullName}
                                    onChange={(e) => setNewUser({...newUser, fullName: e.target.value})}
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-bold">Email Address</label>
                                <input 
                                    type="email" className="form-control" placeholder="Enter email address"
                                    required value={newUser.email}
                                    onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label fw-bold">Role</label>
                                <select 
                                    className="form-select"
                                    value={newUser.role}
                                    onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                                >
                                    <option value="STUDENT">STUDENT</option>
                                    <option value="TEACHER">TEACHER</option>
                                    <option value="ADMIN">ADMIN</option>
                                </select>
                            </div>
                        </div>

                        <div className="mt-4 pt-3 border-top d-flex justify-content-end">
                            <button type="button" className="btn btn-light me-2" onClick={() => navigate(-1)}>Cancel</button>
                            <button type="submit" className="btn btn-primary px-4" disabled={loading}>
                                {loading ? "Creating..." : "Confirm Create"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UserCreatePage;