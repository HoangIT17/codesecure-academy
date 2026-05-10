import React, { useEffect, useState, useCallback } from 'react';
import userService from '../../../services/userService';
import { Search, Eye, Edit, Trash2, UserPlus, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import toast from 'react-hot-toast';
import styles from './UserListPage.module.css'; 
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';


const UserListPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const navigate = useNavigate();

    
    const [filters, setFilters] = useState({
        keyword: '',
        role: '',
        status: ''
    });
    
    // State lưu thông tin từ Form
    const [newUser, setNewUser] = useState({
        username: '', fullName: '', email: '', role: 'STUDENT' 
    });

    const fetchUsers = useCallback(async (page = 0) => {
        setLoading(true);
        try {
            const response = await userService.getAllUsers({ 
                page, 
                size: 10, 
                ...filters 
            });

            const pageData = response.data; 

            if (pageData && pageData.content) {
                setUsers(pageData.content);
                setTotalPages(pageData.totalPages);
                setCurrentPage(pageData.number);
            } else {
                setUsers([]);
                setTotalPages(0);
            }
        } catch (error) {
            console.error("Fetch error:", error);
            toast.error("Failed to load users list");
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        fetchUsers(0);
    }, [filters.role, filters.status, fetchUsers]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        fetchUsers(0);
    };

    
        const handleAddUser = async (e) => {
        e.preventDefault();
        const loadingToast = toast.loading("Creating account...");
        try {
            await userService.createUser(newUser);
            toast.success("Created successfully! Password has been sent to Email.", { id: loadingToast });
            
            // Close Modal using Bootstrap API
            const modalElement = document.getElementById('addUserModal');
            const modal = window.bootstrap.Modal.getInstance(modalElement);
            if (modal) modal.hide();

            fetchUsers(0); // Refresh the list
            setNewUser({ username: '', fullName: '', email: '', role: 'STUDENT' }); 
        } catch (error) {
            // Show specific error message from Backend if available
            const errorMsg = error.response?.data?.message || "Failed to create User";
            toast.error(errorMsg, { id: loadingToast });
        }
    };

    const handleImportExcel = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // 1. Check file extension (Convert to lowercase for comparison)
    const fileName = file.name.toLowerCase();
    if (!fileName.endsWith('.xlsx') && !fileName.endsWith('.xls')) {
        toast.error("Please select a valid Excel file (.xlsx or .xls)!");
        e.target.value = ""; 
        return;
    }

    const loadingToast = toast.loading("Processing Excel data...");
    try {
        // 2. Upload file to Backend
        await userService.importExcel(file);
        
        toast.success("User list imported successfully!", { id: loadingToast });
        fetchUsers(0); // Refresh the table
    } catch (error) {
        // 3. Handle Server Errors
        const errorMsg = error.response?.data?.message || "File content error or server not responding!";
        toast.error(errorMsg, { id: loadingToast });
    } finally {
        e.target.value = ""; // Reset input so the same file can be re-selected
    }
};

    const handleViewDetail = (id) => {
        // Just navigate to the new page
        navigate(`/admin/users/${id}`);
    };

    const handleEdit = (id) => {
    // Navigate to the edit page (e.g., /admin/users/edit/4)
    navigate(`/admin/users/edit/${id}`);
};
    
    // Function to handle User Deletion
    const handleDelete = async (userId) => {
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "Delete this user permanently?",
            icon: 'warning',
            width: '350px', // <--- Thêm dòng này để thu ngắn chiều ngang lại
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes',
            cancelButtonText: 'No',
            customClass: {
            title: 'fs-5', // Giảm size chữ tiêu đề nếu muốn (dùng class Bootstrap)
            content: 'small'
            }
        });

        if (!result.isConfirmed) return;

        const token = localStorage.getItem('accessToken'); 
        
        try {
            await axios.delete(`http://localhost:8080/v1/users/${userId}`, {
            headers: {
                Authorization: `Bearer ${token}` 
            }
            });
            
            // Show a mini success notification
            Swal.fire({
            title: 'Deleted!',
            text: 'User removed.',
            icon: 'success',
            width: '300px', // Ngắn lại cho đồng bộ
            timer: 1500,    // Tự đóng sau 1.5 giây cho nhanh
            showConfirmButton: false
            });
            
            fetchUsers(); 
        } catch (error) {
            console.error("Delete user error:", error);
            Swal.fire({
            title: 'Error!',
            text: 'Permission denied.',
            icon: 'error',
            width: '350px'
            });
        }
        };

    return (
        <div className="container-fluid py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="fw-bold m-0 text-primary">User Management</h3>
                
                <div className="d-flex gap-2">
                    {/* Nút Import Excel */}
                    <label 
                        className="btn d-flex align-items-center gap-2 border bg-white shadow-sm" 
                        style={{
                            borderRadius: '10px', 
                            cursor: 'pointer', 
                            padding: '8px 16px', 
                            borderColor: '#dee2e6', 
                            color: '#198754',
                            transition: 'opacity 0.2s ease'
                        }}
                        onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
                        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                    >
                        <i className="fa-solid fa-file-excel text-success"></i>
                        <span className="small fw-bold">Import Excel</span>
                        <input type="file" hidden accept=".xlsx, .xls" onChange={handleImportExcel} />
                    </label>

                    {/* Nút Add User */}
                    <button className="btn btn-primary" onClick={() => navigate('/admin/users/create')}>
                        <i className="fa-solid fa-plus me-2"></i> Add New User
                    </button>
                </div>
            </div>

            {/* FILTER SECTION */}
            <div className="mb-4">
                <form className="row g-2 align-items-center" onSubmit={handleSearchSubmit}>
                    <div className="col-md-5">
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        background: '#f8f9fa',
                        border: '1px solid #e9ecef',
                        borderRadius: '10px',
                        padding: '0 12px',
                        height: '46px',
                        transition: 'all 0.2s ease'
                    }}
                    onFocus={(e) => {
                        e.currentTarget.style.background = '#fff';
                        e.currentTarget.style.borderColor = '#0d6efd';
                        e.currentTarget.style.boxShadow = '0 0 0 0.2rem rgba(13, 110, 253, 0.1)';
                    }}
                    onBlur={(e) => {
                        e.currentTarget.style.background = '#f8f9fa';
                        e.currentTarget.style.borderColor = '#e9ecef';
                        e.currentTarget.style.boxShadow = 'none';
                    }}>
                        <Search size={16} className="text-muted" style={{ flexShrink: 0 }} />
                        <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Search by name or email..." 
                        value={filters.keyword}
                        onChange={(e) => setFilters({...filters, keyword: e.target.value})}
                        style={{
                            border: 'none',
                            background: 'transparent',
                            outline: 'none',
                            boxShadow: 'none',
                            padding: '12px 10px',
                            flex: 1
                        }}
                        />
                    </div>
                    </div>

                    <div className="col-md-2">
                    <select 
                        className="form-select shadow-sm" 
                        style={{ 
                        borderRadius: '10px', 
                        height: '46px',
                        border: '1px solid #e9ecef'
                        }} 
                        value={filters.role} 
                        onChange={(e) => setFilters({...filters, role: e.target.value})}
                    >
                        <option value="">All Roles</option>
                        <option value="ADMIN">ADMIN</option>
                        <option value="TEACHER">TEACHER</option>
                        <option value="STUDENT">STUDENT</option>
                    </select>
                    </div>

                    <div className="col-md-2">
                    <select 
                        className="form-select shadow-sm" 
                        style={{ 
                        borderRadius: '10px', 
                        height: '46px',
                        border: '1px solid #e9ecef'
                        }} 
                        value={filters.status} 
                        onChange={(e) => setFilters({...filters, status: e.target.value})}
                    >
                        <option value="">All Status</option>
                        <option value="ACTIVE">ACTIVE</option>
                        <option value="INACTIVE">INACTIVE</option>
                    </select>
                    </div>

                    <div className="col-md-3 d-flex gap-2">
                    <button 
                        type="submit" 
                        className="btn flex-grow-1" 
                        style={{ 
                        borderRadius: '10px', 
                        height: '46px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        color: 'white',
                        fontWeight: 500,
                        transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-1px)';
                        e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = 'none';
                        }}
                    >
                        Search
                    </button>

                    <button 
                        type="button" 
                        className="btn bg-white" 
                        style={{ 
                        borderRadius: '10px', 
                        width: '46px',
                        height: '46px',
                        border: '1px solid #e9ecef',
                        transition: 'all 0.2s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                        }}
                        onMouseEnter={(e) => {
                        e.target.style.background = '#f8f9fa';
                        e.target.style.borderColor = '#667eea';
                        e.target.style.color = '#667eea';
                        e.target.style.transform = 'translateY(-1px)';
                        }}
                        onMouseLeave={(e) => {
                        e.target.style.background = 'white';
                        e.target.style.borderColor = '#e9ecef';
                        e.target.style.color = '#6c757d';
                        e.target.style.transform = 'translateY(0)';
                        }}
                        onClick={() => setFilters({keyword: '', role: '', status: ''})}
                    >
                        <RotateCcw size={18}/>
                    </button>
                    </div>
                </form>
                </div>

            {/* TABLE SECTION */}
            <div className={styles.cardContainer}>
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="ps-4 py-3  small fw-bold text-muted">Full Name</th>
                                <th className="py-3  small fw-bold text-muted">Email</th>
                                <th className="text-center py-3  small fw-bold text-muted">Role</th>
                                <th className="text-center py-3  small fw-bold text-muted">Status</th>
                                <th className="text-end pe-4 py-3  small fw-bold text-muted">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="5" className="text-center py-5"><div className="spinner-border spinner-border-sm text-primary"></div> Loading...</td></tr>
                            ) : users.length > 0 ? (
                                users.map(user => (
                                    <tr key={user.id}>
                                        <td className="ps-4 fw-bold text-dark">{user.fullName}</td>
                                        <td className="text-muted">{user.email}</td>
                                        <td className="text-center">
                                            <span className="badge bg-light text-primary border border-primary-subtle px-3 py-2" style={{borderRadius: '8px', fontSize: '11px'}}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="text-center">
                                            <span className={`badge rounded-pill px-3 py-2 ${user.status === 'ACTIVE' ? styles.statusActive : styles.statusInactive}`}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="pe-4 text-end">
                                            <div className="d-flex justify-content-end gap-2">
                                                <button onClick={() => handleViewDetail(user.id)} 
                                                className={styles.actionBtn}>
                                                    <Eye size={16} />
                                                </button>
                                                <button 
                                                    className={styles.actionBtn} 
                                                    title="Edit User" 
                                                    onClick={() => handleEdit(user.id)}>
                                                    <Edit size={16} className="text-warning"/>
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(user.id)} 
                                                    className={styles.actionBtn} 
                                                    title="Delete User">
                                                    <Trash2 size={16} className="text-danger"/>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="5" className="text-center py-5 text-muted">No users found matching your filters.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* PAGINATION SECTION */}
                {/* PAGINATION SECTION - CHỈ HIỆN KHI CÓ TỪ 2 TRANG TRỞ LÊN */}
{totalPages > 1 && (
    <div className="d-flex justify-content-between align-items-center p-3 bg-light border-top">
        <small className="text-muted fw-medium">
        Showing page <strong>{currentPage + 1}</strong> of <strong>{totalPages}</strong>
        </small>
        <nav aria-label="Page navigation example">
        <ul className="pagination mb-0 shadow-sm">
            <li className={`page-item ${currentPage === 0 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => fetchUsers(currentPage - 1)} disabled={currentPage === 0}>
                Previous
            </button>
            </li>
            
            {[...Array(totalPages)].map((_, index) => (
            <li key={index} className={`page-item ${currentPage === index ? 'active' : ''}`}>
                <button className="page-link" onClick={() => fetchUsers(index)}>
                {index + 1}
                </button>
            </li>
            ))}

            <li className={`page-item ${currentPage + 1 >= totalPages ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => fetchUsers(currentPage + 1)} disabled={currentPage + 1 >= totalPages}>
                Next
            </button>
            </li>
        </ul>
        </nav>
    </div>
)}
            </div>

            {/* MODAL ADD USER */}
            <div className="modal fade" id="addUserModal" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content border-0 shadow-lg" style={{borderRadius: '15px'}}>
                        <form onSubmit={handleAddUser}>
                            <div className="modal-header bg-primary text-white p-4" style={{borderTopLeftRadius: '15px', borderTopRightRadius: '15px'}}>
                                <h5 className="modal-title fw-bold">Thêm User Mới</h5>
                                <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                            </div>
                            <div className="modal-body p-4">
                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Username</label>
                                    <input type="text" className="form-control" required value={newUser.username}
                                        onChange={e => setNewUser({...newUser, username: e.target.value})} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Họ và Tên</label>
                                    <input type="text" className="form-control" required value={newUser.fullName}
                                        onChange={e => setNewUser({...newUser, fullName: e.target.value})} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Email</label>
                                    <input type="email" className="form-control" required value={newUser.email}
                                        onChange={e => setNewUser({...newUser, email: e.target.value})} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Vai trò</label>
                                    <select className="form-select" value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})}>
                                        <option value="STUDENT">Student</option>
                                        <option value="TEACHER">Teacher</option>
                                        <option value="ADMIN">Admin</option>
                                    </select>
                                </div>
                            </div>
                            <div className="modal-footer border-0 p-4 text-center">
                                <button type="submit" className="btn btn-primary w-100 py-2 shadow">Create User</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

           
        </div>
    );
};

export default UserListPage;