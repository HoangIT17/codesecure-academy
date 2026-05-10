import React from 'react';
import { Card, Button } from 'react-bootstrap';

const CourseCard = ({ course, onBuy, isBuying }) => {
    // Hàm format tiền VNĐ
    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    };

    return (
        <Card className="h-100 shadow-sm border-0 transition-all hover-shadow-lg" style={{ borderRadius: '15px', overflow: 'hidden' }}>
            {/* Ảnh Thumbnail (Đã bỏ Badge giá ở góc) */}
            <div className="position-relative">
                <Card.Img 
                    variant="top" 
                    src={course.thumbnail || 'https://via.placeholder.com/300x180'} 
                    style={{ height: '180px', objectFit: 'cover' }}
                />
            </div>
            
            <Card.Body className="d-flex flex-column p-4">
                {/* Tên khóa học */}
                <Card.Title className="fw-bold text-dark mb-3 fs-5 line-clamp-2" style={{ minHeight: '48px' }}>
                    {course.title}
                </Card.Title>
                
                {/* Thông tin giảng viên & số bài học */}
                <div className="mb-3">
                    <small className="text-muted d-block mb-2">
                        <i className="fa-solid fa-user-tie me-2 text-primary"></i>
                        Instructor: <strong className="text-dark">{course.creatorName || 'Expert Mentor'}</strong>
                    </small>
                    <small className="text-muted">
                        <i className="fa-solid fa-layer-group me-2 text-success"></i>
                        {course.totalLessons} Lessons
                    </small>
                </div>

                {/* Mô tả ngắn */}
                <Card.Text className="text-muted small mb-4 line-clamp-3">
                    {course.description || "Master this technology with our comprehensive course..."}
                </Card.Text>

                {/* 🌟 KHU VỰC GIÁ VÀ NÚT MUA ĐƯỢC THIẾT KẾ LẠI */}
                <div className="mt-auto pt-3 border-top">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="text-muted fw-semibold">Course Price</span>
                        <span className="fs-5 fw-bold text-danger">{formatPrice(course.price)}</span>
                    </div>
                    
                    <Button 
                        variant="primary" 
                        className="w-100 fw-bold py-2 rounded-pill shadow-sm"
                        onClick={() => onBuy(course.id)}
                        disabled={isBuying}
                    >
                        {isBuying ? (
                            <><span className="spinner-border spinner-border-sm me-2"></span>Processing...</>
                        ) : (
                            <><i className="fa-solid fa-cart-shopping me-2"></i>Buy Now</>
                        )}
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
};

export default CourseCard;