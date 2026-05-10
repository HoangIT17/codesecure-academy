import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom'; // ❌ Xóa useParams vì không dùng ở đây
import { fetchKnowledge, trainChatbot, deleteKnowledge } from "../../../redux/slices/chatbotSlice";

const ChatbotManagement = () => {
    const dispatch = useDispatch();
    const { knowledgeList, isLoading } = useSelector((state) => state.chatbot);
    const navigate = useNavigate();

    // Form, Pagination & Search State
    const [formData, setFormData] = useState({ question: "", answer: "" });
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState(""); // 🔍 Thêm state cho Search
    const itemsPerPage = 6;

    // Gọi API fetch dữ liệu (Có truyền searchTerm nếu có)
    useEffect(() => {
        // Truyền searchTerm vào đây để gửi lên Backend
        dispatch(fetchKnowledge(searchTerm));
    }, [dispatch, searchTerm]); // 🔄 Khi searchTerm thay đổi, useEffect sẽ chạy lại

    // Calculate Pagination
    const totalPages = Math.ceil(knowledgeList.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = knowledgeList.slice(indexOfFirstItem, indexOfLastItem);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleTrainSubmit = (e) => {
        e.preventDefault();
        if (!formData.question.trim() || !formData.answer.trim()) return;

        dispatch(trainChatbot(formData)).then((res) => {
            if (!res.error) {
                setFormData({ question: "", answer: "" });
                Swal.fire({ icon: 'success', title: 'Trained!', timer: 1500, showConfirmButton: false });
            }
        });
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                dispatch(deleteKnowledge(id)).then(() => {
                    Swal.fire('Deleted!', 'Knowledge has been removed.', 'success');
                });
            }
        });
    };

    return (
        <div className="container-fluid py-4">
            <div className="card shadow-sm border-0">
                <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                    <h3 className="mb-0 text-primary"><i className="fa-solid fa-robot me-2"></i>Chatbot Management</h3>
                    
                    {/* 🔍 Ô Search thông minh */}
                    
                </div>
                
                <div className="card-body">
                    {/* --- Training Form --- */}
                    <form onSubmit={handleTrainSubmit} className="row g-3 mb-4 p-3 bg-light rounded shadow-sm">
                        <div className="col-md-4">
                            <input
                                type="text"
                                name="question"
                                className="form-control"
                                placeholder="Enter user question..."
                                value={formData.question}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div className="col-md-6">
                            <input
                                type="text"
                                name="answer"
                                className="form-control"
                                placeholder="Enter bot answer..."
                                value={formData.answer}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div className="col-md-2 d-grid">
                            <button type="submit" className="btn btn-primary" disabled={isLoading}>
                                {isLoading ? <span className="spinner-border spinner-border-sm"></span> : "Train Bot"}
                            </button>
                        </div>
                    </form>
                   {/* --- Search Bar Section --- */}
                    <div className="d-flex justify-content-between align-items-center mb-4 mt-4">
                        {/* Cụm Search & Reset nằm bên trái cho gọn */}
                        <div className="d-flex gap-2">
                            <div className="input-group shadow-sm" style={{ width: "500px" }}> {/* Tăng width lên 500px */}
                                <span className="input-group-text bg-white border-end-0 text-primary" style={{ borderColor: "#dee2e6" }}>
                                    <i className="fa-solid fa-magnifying-glass"></i>
                                </span>
                                <input 
                                    type="text" 
                                    className="form-control border-start-0 ps-1 shadow-none" 
                                    placeholder="Search by keywords in questions or answers..." 
                                    style={{ borderColor: "#dee2e6" }}
                                    value={searchTerm}
                                    onChange={(e) => {
                                        setSearchTerm(e.target.value);
                                        setCurrentPage(1); 
                                    }}
                                />
                                {searchTerm && (
                                    <button 
                                        className="btn btn-white border border-start-0 ps-0 text-danger" 
                                        style={{ borderColor: "#dee2e6" }}
                                        onClick={() => setSearchTerm("")}
                                        type="button"
                                    >
                                        <i className="fa-solid fa-circle-xmark"></i>
                                    </button>
                                )}
                            </div>

                            {/* Nút Reset nằm ngay sau ô Search */}
                            <button 
                                className="btn btn-outline-secondary d-flex align-items-center gap-2 shadow-sm"
                                onClick={() => {
                                    setSearchTerm("");
                                    setCurrentPage(1);
                                }}
                            >
                                <i className="fa-solid fa-rotate-right"></i> Reset
                            </button>
                        </div>

                        {/* Hiển thị số lượng kết quả bên phải cho cân đối */}
                        <div className="text-muted small">
                            <i className="fa-solid fa-database me-1"></i>
                            Total: <strong>{knowledgeList.length}</strong> records
                        </div>
                    </div>

                    {/* --- Data Table --- */}
                    <div className="table-responsive shadow-sm rounded">
                        <table className="table table-hover align-middle border mb-0">
                            <thead className="text-white">
                                <tr>
                                    <th style={{ backgroundColor: "#0d6efd", color: "white", width: "5%", padding: "12px" }}>ID</th>
                                    <th style={{ backgroundColor: "#0d6efd", color: "white", width: "25%", padding: "12px" }}>Question</th>
                                    <th style={{ backgroundColor: "#0d6efd", color: "white", width: "55%", padding: "12px" }}>Answer</th>
                                    <th style={{ backgroundColor: "#0d6efd", color: "white", width: "15%", textAlign: "center", padding: "12px" }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentItems.length > 0 ? (
                                    currentItems.map((item) => (
                                        <tr key={item.id}>
                                            <td className="fw-bold ps-3">{item.id}</td>
                                            <td>{item.question}</td>
                                            <td className="text-muted" style={{ whiteSpace: "normal" }}>{item.answer}</td>
                                            <td className="text-center">
                                                <div className="d-flex gap-2 justify-content-center">
                                                    <button className="btn btn-outline-info btn-sm" onClick={() => navigate(`/admin/chatbot/${item.id}`)} title="View Details">
                                                        <i className="fa-solid fa-eye"></i>
                                                    </button>
                                                    <button className="btn btn-outline-warning btn-sm" onClick={() => navigate(`/admin/chatbot/edit/${item.id}`)} title="Edit">
                                                        <i className="fa-solid fa-pen"></i>
                                                    </button>
                                                    <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(item.id)} title="Delete">
                                                        <i className="fa-solid fa-trash"></i>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr><td colSpan="4" className="text-center py-4">No data found.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* --- Pagination --- */}
                    {totalPages >= 2 && (
                        <nav aria-label="Page navigation" className="mt-4">
                            <ul className="pagination justify-content-center">
                                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                                    <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>Previous</button>
                                </li>
                                {[...Array(totalPages)].map((_, index) => (
                                    <li key={index} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}>
                                        <button className="page-link" onClick={() => setCurrentPage(index + 1)}>{index + 1}</button>
                                    </li>
                                ))}
                                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                                    <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
                                </li>
                            </ul>
                        </nav>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChatbotManagement;