import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Container, Card, Button } from 'react-bootstrap';

const PaymentResult = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // 🌟 KHÔNG dùng useState/useEffect cho status nữa.
    // Tính toán trực tiếp từ URL ngay khi render.
    const queryParams = new URLSearchParams(location.search);
    const responseCode = queryParams.get('vnp_ResponseCode');

    // Xác định trạng thái dựa trên responseCode
    let status = 'processing';
    if (responseCode === '00') {
        status = 'success';
    } else if (responseCode !== null) {
        status = 'fail';
    }

    const renderContent = () => {
        if (status === 'success') {
            return (
                <div className="text-center animate__animated animate__fadeIn">
                    <div className="mb-4">
                        <i className="fa-solid fa-circle-check text-success display-1"></i>
                    </div>
                    <h2 className="fw-bold text-dark mb-3">Payment Successful!</h2>
                    <p className="text-muted mb-4">
                        Congratulations! Your course has been activated.
                    </p>
                    <Button variant="primary" className="rounded-pill px-4" onClick={() => navigate('/student/my-courses')}>
                        Go to My Courses
                    </Button>
                </div>
            );
        }

        if (status === 'fail') {
            return (
                <div className="text-center animate__animated animate__fadeIn">
                    <div className="mb-4">
                        <i className="fa-solid fa-circle-xmark text-danger display-1"></i>
                    </div>
                    <h2 className="fw-bold text-dark mb-3">Payment Failed</h2>
                    <p className="text-muted mb-4">Something went wrong. Please try again.</p>
                    <Button variant="danger" className="rounded-pill px-4" onClick={() => navigate('/shopping')}>
                        Try Again
                    </Button>
                </div>
            );
        }

        return <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>;
    };

    return (
        <Container className="d-flex align-items-center justify-content-center min-vh-100 py-5">
            <Card className="border-0 shadow-lg p-5 rounded-4" style={{ maxWidth: '600px', width: '100%' }}>
                <Card.Body>{renderContent()}</Card.Body>
            </Card>
        </Container>
    );
};

export default PaymentResult;