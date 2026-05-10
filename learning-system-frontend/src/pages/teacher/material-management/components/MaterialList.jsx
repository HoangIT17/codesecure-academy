import React from 'react';

const MaterialList = ({ materials, loading, onEdit, onDelete, onViewDetail }) => {
    
    if (loading) {
        return <div className="text-center my-5"><div className="spinner-border text-success"></div></div>;
    }

    if (materials.length === 0) {
        return (
            <div className="text-center text-muted py-5 bg-light rounded-3 border">
                <i className="fa-regular fa-folder-open fs-1 mb-3"></i>
                <h4>No materials available</h4>
                <p>Please upload the first material for this class.</p>
            </div>
        );
    }

    return (
        <div className="row g-3">
            {materials.map((mat) => (
                <div key={mat.id} className="col-12">
                    <div className="card shadow-sm border-0 hover-shadow transition-all">
                        <div className="card-body d-flex justify-content-between align-items-center p-4">
                            <div>
                                <h5 className="fw-bold text-dark mb-1">
                                    {mat.title || mat.name || "Untitled Material"}
                                </h5>
                                <p className="text-muted small mb-2 text-truncate" style={{ maxWidth: '400px' }}>
                                    {mat.description || "No description available"}
                                </p>
                                <a 
                                    href={mat.fileUrl || mat.externalLink || "#"} // 🌟 ĐÃ SỬA: Lấy 1 trong 2 link
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    // Thêm logic: Nếu không có cả 2 link thì làm mờ nút đi
                                    className={`btn btn-sm rounded-pill px-3 ${(!mat.fileUrl && !mat.externalLink) ? 'btn-outline-secondary disabled' : 'btn-outline-success'}`}
                                >
                                    <i className="fa-solid fa-link me-1"></i> Access Material
                                </a>
                            </div>
                            
                            <div className="d-flex gap-2">
                                <button className="btn btn-light text-info border shadow-sm" onClick={() => onViewDetail(mat.id)}>
                                    <i className="fa-solid fa-circle-info"></i> Details
                                </button>
                                <button className="btn btn-light text-primary border shadow-sm" onClick={() => onEdit(mat)}>
                                    <i className="fa-solid fa-pen"></i> Edit
                                </button>
                                <button className="btn btn-light text-danger border shadow-sm" onClick={() => onDelete(mat.id)}>
                                    <i className="fa-solid fa-trash"></i> Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MaterialList;