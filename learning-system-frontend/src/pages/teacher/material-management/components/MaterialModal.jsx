import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addMaterial, updateMaterial } from '../../../../redux/slices/materialSlice';
import Swal from 'sweetalert2';

const MaterialModal = ({ show, onClose, classId, editingData }) => {
    const dispatch = useDispatch();
    const [uploadMode, setUploadMode] = useState('URL');
    // 🌟 KHỞI TẠO STATE CHUẨN: rạch ròi các trường
    const [formData, setFormData] = useState({ 
        title: '', 
        description: '', 
        fileUrl: '', // Đây sẽ là link ngoài (external link)
        file: null   // Đây là file vật lý
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (editingData) {
            setFormData({
                title: editingData.title || '',
                description: editingData.description || '',
                // 🌟 ƯU TIÊN LẤY LINK NGOÀI NẾU CÓ
                fileUrl: editingData.externalLink || editingData.fileUrl || '',
                file: null
            });
            // Nếu có externalLink thì để mode URL, nếu chỉ có fileUrl (từ server) thì để mode FILE
            setUploadMode(editingData.externalLink ? 'URL' : 'FILE'); 
        } else {
            setFormData({ title: '', description: '', fileUrl: '', file: null });
            setUploadMode('URL');
        }
    }, [editingData, show]);

    if (!show) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        // 🌟 PAYLOAD GỬI ĐI PHẢI KHỚP VỚI REDUX ĐANG ĐỢI
        const payload = { 
            ...formData, 
            uploadMode, 
            classId 
        };

        try {
            if (editingData) {
                await dispatch(updateMaterial({ id: editingData.id, payload })).unwrap();
                Swal.fire('Success', 'Material updated successfully!', 'success');
            } else {
                await dispatch(addMaterial(payload)).unwrap();
                Swal.fire('Success', 'New material added successfully!', 'success');
            }
            onClose();
        } catch  {
            Swal.fire('Error', 'Cannot save material. Please try again!', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-0 shadow">
                    <div className="modal-header bg-light">
                        <h5 className="modal-title fw-bold" style={{ color: '#006D5B' }}>
                            {editingData ? "✏️ Edit Material" : "➕ Add New Material"}
                        </h5>
                        <button type="button" className="btn-close" onClick={onClose}></button>
                    </div>
                    
                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">
                            <div className="mb-3">
                                <label className="form-label fw-bold small">Title</label>
                                <input type="text" className="form-control" required
                                    value={formData.title} 
                                    onChange={e => setFormData({...formData, title: e.target.value})} />
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-bold small d-block">Material Type</label>
                                <div className="btn-group w-100">
                                    <input type="radio" className="btn-check" id="modeUrl" 
                                        checked={uploadMode === 'URL'} 
                                        onChange={() => {
                                            setUploadMode('URL');
                                            setFormData({...formData, file: null}); // Xóa file nếu chuyển sang link
                                        }} />
                                    <label className="btn btn-outline-success" htmlFor="modeUrl">
                                        <i className="fa-solid fa-link me-1"></i> URL Link
                                    </label>

                                    <input type="radio" className="btn-check" id="modeFile" 
                                        checked={uploadMode === 'FILE'} 
                                        onChange={() => {
                                            setUploadMode('FILE');
                                            setFormData({...formData, fileUrl: ''}); // Xóa link nếu chuyển sang file
                                        }} />
                                    <label className="btn btn-outline-success" htmlFor="modeFile">
                                        <i className="fa-solid fa-upload me-1"></i> Upload File
                                    </label>
                                </div>
                            </div>

                            {uploadMode === 'URL' ? (
                                <div className="mb-3">
                                    <label className="form-label fw-bold small">External Link (Drive/Youtube)</label>
                                    <input type="url" className="form-control" placeholder="https://..." 
                                        value={formData.fileUrl} 
                                        onChange={e => setFormData({...formData, fileUrl: e.target.value})} 
                                        required={uploadMode === 'URL'} />
                                </div>
                            ) : (
                                <div className="mb-3">
                                    <label className="form-label fw-bold small">Select File (PDF, Docx, Excel)</label>
                                    <input type="file" className="form-control" 
                                        onChange={e => setFormData({...formData, file: e.target.files[0]})} 
                                        required={uploadMode === 'FILE' && !editingData} />
                                    {editingData && !formData.file && (
                                        <div className="form-text text-success italic small">
                                            <i className="fa-solid fa-circle-info me-1"></i> Current file exists. Upload new to replace.
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="mb-3">
                                <label className="form-label fw-bold small">Description</label>
                                <textarea className="form-control" rows="3"
                                    value={formData.description} 
                                    onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button type="button" className="btn btn-light border" onClick={onClose}>Cancel</button>
                            <button type="submit" className="btn text-white fw-bold" style={{ backgroundColor: '#006D5B' }} disabled={isSubmitting}>
                                {isSubmitting ? <span className="spinner-border spinner-border-sm me-2"></span> : null}
                                {isSubmitting ? "Processing..." : "Save Material"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default MaterialModal;