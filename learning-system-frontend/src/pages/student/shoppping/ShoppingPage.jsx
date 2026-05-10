import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Row, Col, Spinner, Alert, Modal, Button } from 'react-bootstrap';
import { fetchShopCoursesAction } from '../../../redux/slices/shoppingSlice';
import CourseCard from './components/CourseCard';
import { useNavigate } from 'react-router-dom';

const ShoppingPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { courses = [], loading = false, error = null } = useSelector(state => state.shopping || {});

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const studentId = user.id;

    // 🌟 STATE CHO THANH TOÁN ẢO (MOCK PAYMENT)
    const [showPayment, setShowPayment] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        if (studentId) {
            dispatch(fetchShopCoursesAction(studentId));
        }
    }, [dispatch, studentId]);

    // Bấm nút Buy Now -> Mở Popup QR Code
    const handleBuyCourse = (courseId) => {
        if (!studentId) {
            alert("Please login to purchase courses!");
            return;
        }
        const course = courses.find(c => c.id === courseId);
        setSelectedCourse(course);
        setShowPayment(true);
    };

    // Nút giả lập thanh toán thành công
    // Thêm chữ 'async' vào đầu hàm
const handleMockPaymentSuccess = async () => {
    setIsProcessing(true);
    
    try {
        // 🌟 1. GỌI API LƯU VÀO DATABASE Ở ĐÂY 🌟
        // Thay vì gọi buyCourseAction (để lấy link VNPay), 
        // bạn sẽ gọi API thêm học viên vào lớp (Ví dụ: enrollCourseAction)
        
        // await dispatch(enrollCourseAction({ 
        //     courseId: selectedCourse.id, 
        //     studentId: studentId 
        // })).unwrap(); 
        
        // 🌟 2. Nếu API thành công, mới cho chạy hiệu ứng và chuyển trang
        setTimeout(() => {
            setIsProcessing(false);
            setShowPayment(false);
            
            // Bay sang trang thông báo thành công
            navigate('/student/vnpay-callback?vnp_ResponseCode=00'); 
        }, 1500);

    } catch (error) {
        // 🌟 3. Nếu lỗi DB (ví dụ: đã mua rồi), thì báo lỗi
        setIsProcessing(false);
        alert(error || "Có lỗi xảy ra khi lưu vào hệ thống!");
    }
};

    if (loading) return (
        <Container className="text-center py-5">
            <Spinner animation="grow" variant="primary" />
            <p className="mt-3 text-muted fw-bold">Loading the Marketplace...</p>
        </Container>
    );

    return (
        <Container className="py-5 min-vh-100">
            <div className="mb-5 text-center">
                <h2 className="fw-bold display-6 text-primary mb-2">🚀 CodeSecure Marketplace</h2>
                <p className="text-muted">Upgrade your skills with our premium programming courses</p>
                <hr className="w-25 mx-auto border-primary border-2" />
            </div>

            {error && <Alert variant="danger" className="mb-4 shadow-sm">{error}</Alert>}

            <Row className="g-4">
                {courses?.length > 0 ? (
                    courses.map(course => (
                        <Col key={course.id} xs={12} md={6} lg={4}>
                            <CourseCard 
                                course={course} 
                                onBuy={handleBuyCourse}
                            />
                        </Col>
                    ))
                ) : (
                    <Col xs={12} className="text-center py-5">
                        <div className="bg-light p-5 rounded-4 shadow-sm">
                            <i className="fa-solid fa-box-open display-1 text-muted mb-3"></i>
                            <h4 className="text-muted">Oops! No new courses found for you.</h4>
                        </div>
                    </Col>
                )}
            </Row>

            {/* 🌟 POPUP THANH TOÁN ẢO (MOCK GATEWAY) */}
            <Modal show={showPayment} onHide={() => !isProcessing && setShowPayment(false)} centered backdrop="static">
                <Modal.Header closeButton={!isProcessing} className="bg-light">
                    <Modal.Title className="fw-bold text-dark">
                        <i className="fa-solid fa-qrcode me-2 text-primary"></i>
                        E-Wallet Checkout (Demo)
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body className="text-center p-4">
                    <h5 className="mb-3 text-primary">{selectedCourse?.title}</h5>
                    
                    {/* Ảnh QR Code Demo (Bạn có thể thay bằng ảnh VietQR thật của bạn) */}
                    <div className="p-3 border rounded-3 bg-white d-inline-block shadow-sm mb-3">
                        <img 
                            src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=MockPaymentForCodeSecure" 
                            alt="QR Code" 
                            style={{ width: '200px', height: '200px' }}
                        />
                    </div>
                    
                    <h4 className="fw-bold text-danger mb-4">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(selectedCourse?.price || 0)}
                    </h4>
                    
                    <p className="text-muted small mb-0">
                        * Quét mã QR bằng ứng dụng ngân hàng hoặc MoMo.<br/>Đây là giao diện giả lập cho đồ án.
                    </p>
                </Modal.Body>
                <Modal.Footer className="justify-content-center border-0 pb-4">
                    <Button variant="secondary" onClick={() => setShowPayment(false)} disabled={isProcessing} className="px-4 rounded-pill">
                        Hủy bỏ
                    </Button>
                    <Button variant="success" onClick={handleMockPaymentSuccess} disabled={isProcessing} className="px-4 rounded-pill fw-bold shadow-sm">
                        {isProcessing ? (
                            <><Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2"/> Đang xử lý...</>
                        ) : (
                            <><i className="fa-solid fa-check-circle me-2"></i> Xác nhận đã chuyển khoản</>
                        )}
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
};

export default ShoppingPage;