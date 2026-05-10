import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchJoinedClassesAction } from '../../../redux/slices/studentClassSlice';
import { Row, Col, Spinner, Alert } from 'react-bootstrap';
import ClassCard from './components/ClassCard';

const JoinedClassList = () => {
    const dispatch = useDispatch();
    // Destructure với giá trị mặc định là mảng rỗng [] để tránh lỗi .length
    const { classes = [], loading, error } = useSelector(state => state.studentClass);

    useEffect(() => { 
        dispatch(fetchJoinedClassesAction()); 
    }, [dispatch]);

    if (loading) return (
        <div className="text-center mt-5">
            <Spinner animation="grow" variant="primary" />
            <p className="mt-2 text-muted">Loading your classes...</p>
        </div>
    );
    
    if (error) return <Alert variant="danger" className="mt-4">{error}</Alert>;

    return (
        <div className="p-4">
            <h2 className="fw-bold mb-4 text-primary">📚 My Enrolled Classes</h2>
            <Row className="g-4">
                {/* 🌟 Fix: Sử dụng optional chaining ?.length */}
                {classes?.length > 0 ? (
                    classes.map(item => (
                        <Col key={item.id} xs={12} md={6} lg={4}>
                            <ClassCard item={item} />
                        </Col>
                    ))
                ) : (
                    <Col xs={12}>
                        <div className="text-center py-5 bg-light rounded shadow-sm">
                            <i className="bi bi-journal-x display-1 text-muted"></i>
                            <p className="mt-3 fs-5 text-muted">You have not joined any classes yet.</p>
                        </div>
                    </Col>
                )}
            </Row>
        </div>
    );
};

export default JoinedClassList;