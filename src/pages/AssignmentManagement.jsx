import React, { useState } from 'react';
import { Row, Col, Card, Form, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Plus, Send, FileText, Code, Calendar, AlertCircle } from 'lucide-react';
import api from '../services/api';
import { toast } from 'react-toastify';

const CSE_SUBJECTS = ['Data Structures', 'Java', 'Python', 'DBMS', 'OS', 'AI', 'ML'];

const AssignmentManagement = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [subject, setSubject] = useState(CSE_SUBJECTS[0]);
    const [dueDate, setDueDate] = useState('');
    const [totalMarks, setTotalMarks] = useState(100);
    const [category, setCategory] = useState('Theory');
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('subject', subject);
        formData.append('dueDate', dueDate);
        formData.append('totalMarks', totalMarks);
        formData.append('category', category);
        if (file) formData.append('file', file);

        try {
            await api.post('/assignments', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success('Assignment assigned successfully!');
            setTitle('');
            setDescription('');
            setDueDate('');
        } catch (error) {
            toast.error('Failed to create assignment');
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-5">
            <div className="mb-4">
                <h3 className="fw-bold text-white">Assignment Management</h3>
                <p className="text-white-50">Assign theoretical or coding tasks with AI plagiarism tracking.</p>
            </div>

            <Row className="g-4">
                <Col lg={7}>
                    <Card className="glass-card border-0 p-4">
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3">
                                <Form.Label className="text-white-50 small">Assignment Title</Form.Label>
                                <Form.Control 
                                    className="glass-input" 
                                    placeholder="e.g. Implement Stack using Linked List"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required 
                                />
                            </Form.Group>

                            <Row className="g-3 mb-3">
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Label className="text-white-50 small">Subject</Form.Label>
                                        <Form.Select className="glass-input" value={subject} onChange={(e) => setSubject(e.target.value)}>
                                            {CSE_SUBJECTS.map(sub => <option key={sub} value={sub}>{sub}</option>)}
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Label className="text-white-50 small">Category</Form.Label>
                                        <Form.Select className="glass-input" value={category} onChange={(e) => setCategory(e.target.value)}>
                                            <option value="Theory">Theory (PDF/DOC)</option>
                                            <option value="Coding">Coding (Direct Text/Submission)</option>
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Form.Group className="mb-3">
                                <Form.Label className="text-white-50 small">Problem Description</Form.Label>
                                <Form.Control 
                                    as="textarea"
                                    rows={5}
                                    className="glass-input" 
                                    placeholder="Detail the requirements, constraints, and expected output..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                />
                            </Form.Group>

                            <Row className="g-3 mb-4">
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Label className="text-white-50 small">Due Date</Form.Label>
                                        <Form.Control 
                                            type="datetime-local" 
                                            className="glass-input" 
                                            value={dueDate}
                                            onChange={(e) => setDueDate(e.target.value)}
                                            required 
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Label className="text-white-50 small">Total Marks</Form.Label>
                                        <Form.Control 
                                            type="number" 
                                            className="glass-input" 
                                            value={totalMarks}
                                            onChange={(e) => setTotalMarks(e.target.value)}
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>

                            <div className="mb-4">
                                <Form.Label className="text-white-50 small">Attachment (Optional Template/Doc)</Form.Label>
                                <input type="file" className="form-control glass-input" onChange={(e) => setFile(e.target.files[0])} />
                            </div>

                            <Button type="submit" className="btn-primary-premium w-100 py-3" disabled={loading}>
                                <Send size={18} className="me-2" /> {loading ? 'Publishing...' : 'Assign to Students'}
                            </Button>
                        </Form>
                    </Card>
                </Col>

                <Col lg={5}>
                    <Card className="glass-card border-0 p-4 mb-4">
                        <h5 className="text-white mb-4">Assignment Insights</h5>
                        <div className="d-grid gap-3">
                            <div className="p-3 rounded-4 bg-primary bg-opacity-10 border border-primary border-opacity-20 d-flex align-items-center">
                                <AlertCircle className="text-primary me-3" />
                                <div className="small text-white-50">AI Plagiarism Check will be auto-enabled for this assignment.</div>
                            </div>
                            <div className="p-3 rounded-4 bg-info bg-opacity-10 border border-info border-opacity-20 d-flex align-items-center">
                                <Calendar className="text-info me-3" />
                                <div className="small text-white-50">Redundant submissions are automatically flagged.</div>
                            </div>
                        </div>
                    </Card>

                    <Card className="glass-card border-0 p-4">
                        <h5 className="text-white mb-4">Live Preview</h5>
                        <div className="p-4 rounded-4" style={{ background: 'rgba(255,255,255,0.03)' }}>
                            <div className="d-flex justify-content-between mb-3">
                                {category === 'Coding' ? <Code className="text-warning" /> : <FileText className="text-primary" />}
                                <Badge bg="secondary" className="bg-opacity-25">{subject}</Badge>
                            </div>
                            <h6 className="text-white fw-bold">{title || 'Assignment Title'}</h6>
                            <p className="text-white-50 small mb-3">{description.substring(0, 100)}...</p>
                            <div className="d-flex justify-content-between x-small text-white-50">
                                <span>Marks: {totalMarks}</span>
                                <span>Due: {dueDate || 'Not set'}</span>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>
        </motion.div>
    );
};

export default AssignmentManagement;
