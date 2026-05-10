import React from 'react';
import { Modal, Button, Spinner, Badge } from 'react-bootstrap';

const ExamDetailsModal = ({ show, onClose, details, loading }) => {
    return (
        <Modal show={show} onHide={onClose} size="lg" centered backdrop="static">
            <Modal.Header closeButton className="bg-primary text-white">
                <Modal.Title>
                    <i className="bi bi-file-earmark-text me-2"></i>
                    Exam Details
                </Modal.Title>
            </Modal.Header>

            <Modal.Body className="bg-light">
                {loading ? (
                    <div className="d-flex justify-content-center py-5">
                        <Spinner animation="border" variant="primary" />
                    </div>
                ) : details ? (
                    <div>
                        {/* --- THÔNG TIN CHUNG --- */}
                        <div className="card border-0 shadow-sm mb-4">
                            <div className="card-body">
                                <h4 className="text-primary fw-bold">{details.title}</h4>
                                <p className="text-muted mb-3">{details.description}</p>
                                
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <p className="mb-1"><i className="bi bi-diagram-3 me-2 text-info"></i><strong>Class ID:</strong> {details.classId}</p>
                                        <p className="mb-1"><i className="bi bi-check-circle me-2 text-success"></i><strong>Pass Score:</strong> {details.passScore}</p>
                                    </div>
                                    <div className="col-md-6">
                                        <p className="mb-1"><i className="bi bi-clock me-2 text-warning"></i><strong>Start:</strong> {new Date(details.startTime).toLocaleString()}</p>
                                        <p className="mb-1"><i className="bi bi-clock-history me-2 text-danger"></i><strong>End:</strong> {new Date(details.endTime).toLocaleString()}</p>
                                    </div>
                                </div>
                                <div className="mt-3">
                                    {details.useLockdownBrowser ? (
                                        <Badge bg="danger" className="px-3 py-2"><i className="bi bi-lock-fill me-1"></i> Lockdown Browser Enabled</Badge>
                                    ) : (
                                        <Badge bg="secondary" className="px-3 py-2"><i className="bi bi-unlock-fill me-1"></i> Normal Browser</Badge>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* --- DANH SÁCH CÂU HỎI --- */}
                        <h5 className="fw-bold mb-3 border-bottom pb-2">
                            <i className="bi bi-list-check me-2"></i>
                            Questions List ({details.questions?.length || 0})
                        </h5>

                        {details.questions && details.questions.length > 0 ? (
                            <div className="list-group shadow-sm">
                                {details.questions.map((q, index) => (
                                    <div key={q.id || index} className="list-group-item list-group-item-action">
                                        <div className="d-flex w-100 justify-content-between">
                                            <h6 className="mb-1 fw-bold text-dark">Question {index + 1}:</h6>
                                            <small className="text-muted">Type: {q.type || 'N/A'}</small>
                                        </div>
                                        <p className="mb-1 text-secondary">{q.content}</p>
                                        <div className="d-flex gap-2">
                                            <small className="text-success fw-bold">Points: {q.points || 1}</small>
                                            {q.options && <small className="text-info">| {q.options.length} Options</small>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="alert alert-warning border-0 shadow-sm text-center">
                                <i className="bi bi-exclamation-triangle me-2"></i> No questions added to this exam yet.
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="text-center py-4 text-muted">No details found.</div>
                )}
            </Modal.Body>

            <Modal.Footer className="bg-white border-top-0">
                <Button variant="secondary" onClick={onClose} className="fw-bold px-4">
                    Close
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ExamDetailsModal;