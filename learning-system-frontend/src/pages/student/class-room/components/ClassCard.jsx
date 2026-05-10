import React from 'react';
import { Card, Badge, Button } from 'react-bootstrap';

const ClassCard = ({ item }) => (
    <Card className="h-100 shadow-sm border-0 transition-hover">
        <Card.Body className="d-flex flex-column">
            <div className="d-flex justify-content-between align-items-start mb-2">
                <Badge bg={item.status === 'ONGOING' ? 'success' : 'info'}>{item.status}</Badge>
                <small className="text-muted">ID: {item.id}</small>
            </div>
            <Card.Title className="fw-bold text-dark mb-2">{item.name}</Card.Title>
            <Card.Subtitle className="mb-3 text-primary small">{item.courseTitle}</Card.Subtitle>
            <Card.Text className="text-muted small flex-grow-1">{item.description}</Card.Text>
            <hr />
            <div className="mb-3 small">
                <div className="mb-1"><strong>👨‍🏫 Teacher:</strong> {item.teacherName}</div>
                <div><strong>👥 Class size:</strong> {item.currentStudents}/{item.maxStudents}</div>
            </div>
            <Button variant="primary" className="w-100 fw-bold">🚀 Join Class</Button>
        </Card.Body>
    </Card>
);
export default ClassCard;