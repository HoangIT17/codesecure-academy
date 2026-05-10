import React from 'react';

const AppPagination = ({ currentPage, totalPages, onPageChange }) => {
    // Không hiển thị nếu chỉ có 1 trang hoặc không có dữ liệu
    if (totalPages <= 1) return null;

    return (
        <div className="d-flex justify-content-between align-items-center p-3 bg-light border-top rounded-bottom">
            <small className="text-muted fw-medium">
                Showing page <strong>{currentPage + 1}</strong> of <strong>{totalPages}</strong>
            </small>
            <nav aria-label="Page navigation">
                <ul className="pagination mb-0 shadow-sm">
                    {/* Nút Previous */}
                    <li className={`page-item ${currentPage === 0 ? 'disabled' : ''}`}>
                        <button 
                            className="page-link shadow-none" 
                            onClick={() => onPageChange(currentPage - 1)} 
                            disabled={currentPage === 0}
                        >
                            Previous
                        </button>
                    </li>

                    {/* Danh sách các số trang */}
                    {[...Array(totalPages)].map((_, index) => (
                        <li key={index} className={`page-item ${currentPage === index ? 'active' : ''}`}>
                            <button 
                                className="page-link shadow-none" 
                                onClick={() => onPageChange(index)}
                            >
                                {index + 1}
                            </button>
                        </li>
                    ))}

                    {/* Nút Next */}
                    <li className={`page-item ${currentPage + 1 >= totalPages ? 'disabled' : ''}`}>
                        <button 
                            className="page-link shadow-none" 
                            onClick={() => onPageChange(currentPage + 1)} 
                            disabled={currentPage + 1 >= totalPages}
                        >
                            Next
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    );
};

export default AppPagination;