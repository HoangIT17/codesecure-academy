import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import userService from '../../../services/userService'; // Đường dẫn tới service của bạn
import { ArrowLeft, User, Mail, Shield, Calendar, Phone, Edit } from 'lucide-react';
import toast from 'react-hot-toast';

const UserDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const res = await userService.getUserById(id);
                // Handle different data structures safely
                const data = res.data.data || res.data;
                setUser(data);
            } catch (error) {
                console.error("Fetch user error:", error);
                toast.error("Could not load user profile.");
                navigate('/admin/users'); // Go back if error
            } finally {
                setLoading(false);
            }
        };
        fetchUserData();
    }, [id, navigate]);

    if (loading) return <div className="p-5 text-center">Loading...</div>;
    if (!user) return <div className="p-5 text-center">User not found.</div>;

    return (
        <div className="container py-5">
            {/* Navigation Header */}
            <div className="d-flex align-items-center justify-content-between mb-4">
                <button onClick={() => navigate(-1)} className="btn btn-outline-secondary d-flex align-items-center gap-2">
                    <ArrowLeft size={18} /> Back to List
                </button>
                <button className="btn btn-primary d-flex align-items-center gap-2" onClick={() => navigate(`/admin/users/edit/${id}`)}>
                    <Edit size={18} /> Edit Profile
                </button>
            </div>

            <div className="row">
                {/* Profile Card (Left) */}
                <div className="col-lg-4 mb-4">
                    <div className="card border-0 shadow-sm text-center p-4">
                        <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '100px', height: '100px' }}>
                            <User size={50} />
                        </div>
                        <h4 className="fw-bold mb-1">{user.fullName}</h4>
                        <p className="text-muted">{user.role}</p>
                        <span className={`badge ${user.status === 'ACTIVE' ? 'bg-success' : 'bg-danger'} px-3 py-2`}>
                            {user.status}
                        </span>
                    </div>
                </div>

                {/* Details Information (Right) */}
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4">
                            <h5 className="card-title fw-bold mb-4 border-bottom pb-2">Account Information</h5>
                            <div className="row g-4">
                                <InfoItem icon={<User size={20} />} label="Username" value={user.username} />
                                <InfoItem icon={<Mail size={20} />} label="Email Address" value={user.email} />
                                <InfoItem icon={<Phone size={20} />} label="Phone Number" value={user.phone || "Not provided"} />
                                <InfoItem icon={<Shield size={20} />} label="System Role" value={user.role} />
                                <InfoItem icon={<Calendar size={20} />} label="Created Date" value={new Date(user.createdAt).toLocaleDateString('vi-VN')} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Component con để hiển thị từng dòng thông tin cho gọn code
const InfoItem = ({ icon, label, value }) => (
    <div className="col-md-6 d-flex align-items-start gap-3">
        <div className="p-2 bg-light rounded text-primary">{icon}</div>
        <div>
            <small className="text-muted d-block">{label}</small>
            <span className="fw-medium text-dark">{value}</span>
        </div>
    </div>
);

export default UserDetailsPage;