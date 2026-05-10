import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchKnowledgeDetails, updateKnowledge } from '../../../redux/slices/chatbotSlice';
import Swal from 'sweetalert2';

const ChatbotEditPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({ question: '', answer: '' });

    useEffect(() => {
        dispatch(fetchKnowledgeDetails(id)).then((res) => {
        if (res.payload) {
            setFormData({ question: res.payload.question, answer: res.payload.answer });
        }
        });
    }, [id, dispatch]);

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(updateKnowledge({ id, data: formData })).then((res) => {
        if (!res.error) {
            Swal.fire('Success', 'Updated successfully!', 'success');
            navigate('/admin/chatbot');
        }
        });
    };

    return (
        <div className="container mt-4">
        <div className="card shadow border-0">
            <div className="card-header bg-primary text-white py-3">
            <h4 className="mb-0">Edit Knowledge #{id}</h4>
            </div>
            <div className="card-body p-4">
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                <label className="form-label fw-bold">Question</label>
                <textarea 
                    className="form-control" 
                    rows="3"
                    value={formData.question}
                    onChange={(e) => setFormData({...formData, question: e.target.value})}
                />
                </div>
                <div className="mb-3">
                <label className="form-label fw-bold">Answer</label>
                <textarea 
                    className="form-control" 
                    rows="6"
                    value={formData.answer}
                    onChange={(e) => setFormData({...formData, answer: e.target.value})}
                />
                </div>
                <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary px-4">Save Changes</button>
                <button type="button" className="btn btn-light px-4" onClick={() => navigate(-1)}>Cancel</button>
                </div>
            </form>
            </div>
        </div>
        </div>
    );
};

export default ChatbotEditPage;