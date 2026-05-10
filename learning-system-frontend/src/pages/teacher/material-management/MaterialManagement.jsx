import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { fetchMaterials, deleteMaterial } from '../../../redux/slices/materialSlice';
import materialService from '../../../services/materialService';
import Swal from 'sweetalert2';

import MaterialList from './components/MaterialList';
import MaterialModal from './components/MaterialModal';

const MaterialManagement = () => {
    const [searchParams] = useSearchParams();
    const classId = searchParams.get("classId"); 

    const dispatch = useDispatch();
    const { materials, loading } = useSelector((state) => state.material);
    
    const [showModal, setShowModal] = useState(false);
    const [editingData, setEditingData] = useState(null);

    useEffect(() => {
        if (classId) {
            dispatch(fetchMaterials(classId));
        }
    }, [dispatch, classId]);

    const handleOpenAdd = () => {
        setEditingData(null);
        setShowModal(true);
    };

    const handleOpenEdit = (material) => {
        setEditingData(material);
        setShowModal(true);
    };

    const handleViewDetail = async (id) => {
        // 🌟 HIỆN LOADING KHI ĐANG FETCH DETAIL
        Swal.fire({
            title: 'Loading...',
            didOpen: () => { Swal.showLoading(); }
        });

        try {
            const res = await materialService.getById(id);
            const data = res.data; 
            Swal.close(); // Đóng loading

            Swal.fire({
                title: `<h4 style="color: #006D5B">${data.title || 'Material Details'}</h4>`,
                html: `
                    <div style="text-align: left; padding: 10px; font-family: sans-serif;">
                        <p style="margin-bottom: 8px;"><strong><i class="fa-solid fa-align-left me-2"></i> Description:</strong></p>
                        <div class="p-2 bg-light rounded text-muted mb-3" style="min-height: 50px;">
                            ${data.description || 'No description available'}
                        </div>
                        <p><strong><i class="fa-solid fa-circle-check me-2 text-success"></i> Type:</strong> 
                            <span class="badge ${data.fileUrl ? 'bg-primary' : 'bg-info'} ms-1">
                                ${data.fileUrl ? 'File Document' : 'External Link'}
                            </span>
                        </p>
                    </div>
                `,
                icon: 'info',
                showCancelButton: true,
                confirmButtonText: '<i class="fa-solid fa-arrow-up-right-from-square me-2"></i> Access Now',
                cancelButtonText: 'Close',
                confirmButtonColor: '#006D5B',
            }).then((result) => {
                const linkToOpen = data.fileUrl || data.externalLink;
                
                if (result.isConfirmed) {
                    if (linkToOpen) {
                        window.open(linkToOpen, '_blank');
                    } else {
                        Swal.fire('Oops!', 'Source not found for this material.', 'warning');
                    }
                }
            });
        } catch  {
            Swal.fire('Error', 'Cannot load material details!', 'error');
        }
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Delete Material?',
            text: "This action cannot be undone!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#6c757d',
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'Cancel'
        }).then((result) => {
            if (result.isConfirmed) {
                // Hiển thị loading khi đang xóa
                Swal.fire({ title: 'Deleting...', didOpen: () => { Swal.showLoading(); } });

                dispatch(deleteMaterial(id)).unwrap()
                    .then(() => {
                        Swal.fire({
                            title: 'Deleted!',
                            text: 'Material has been removed.',
                            icon: 'success',
                            timer: 1500,
                            showConfirmButton: false
                        });
                    })
                    .catch(() => Swal.fire('Error!', 'Cannot delete this material.', 'error'));
            }
        });
    };

    if (!classId) {
        return (
            <div className="container py-5 text-center">
                <div className="card border-0 shadow-sm p-5">
                    <i className="fa-solid fa-layer-group fs-1 text-muted mb-3"></i>
                    <h4 className="text-muted">Please select a class to manage materials.</h4>
                </div>
            </div>
        );
    }

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
                <div>
                    <h2 className="fw-bold mb-0" style={{ color: '#006D5B' }}>
                        <i className="fa-solid fa-folder-tree me-3"></i> Course Materials
                    </h2>
                    <p className="text-muted mb-0 small mt-1">Manage documents and links for your class</p>
                </div>
                <button className="btn text-white fw-bold shadow-sm rounded-pill px-4 hover-scale" 
                        style={{ backgroundColor: '#006D5B' }} onClick={handleOpenAdd}>
                    <i className="fa-solid fa-cloud-arrow-up me-2"></i> New Material
                </button>
            </div>

            <MaterialList 
                materials={materials} 
                loading={loading} 
                onEdit={handleOpenEdit} 
                onDelete={handleDelete} 
                onViewDetail={handleViewDetail} 
            />

            <MaterialModal 
                show={showModal} 
                onClose={() => setShowModal(false)} 
                classId={classId} 
                editingData={editingData} 
            />
        </div>
    );
};

export default MaterialManagement;