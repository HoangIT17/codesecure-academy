import React from 'react';

const Pagination = ({ pagination, onPageChange }) => {
    const { number, totalPages } = pagination;

    // Tạo mảng các số trang để hiển thị
    const pages = Array.from({ length: totalPages }, (_, i) => i);

    if (totalPages <= 1) return null; // Không cần phân trang nếu chỉ có 1 trang

    return (
        <nav className="d-flex justify-content-center mt-4">
        <ul className="pagination shadow-sm">
            <li className={`page-item ${number === 0 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => onPageChange(number - 1)}>Previous</button>
            </li>
            
            {pages.map(p => (
            <li key={p} className={`page-item ${p === number ? 'active' : ''}`}>
                <button className="page-link" onClick={() => onPageChange(p)}>
                {p + 1}
                </button>
            </li>
            ))}

            <li className={`page-item ${number === totalPages - 1 ? 'disabled' : ''}`}>
            <button className="page-link" onClick={() => onPageChange(number + 1)}>Next</button>
            </li>
        </ul>
        </nav>
    );
};

export default Pagination;