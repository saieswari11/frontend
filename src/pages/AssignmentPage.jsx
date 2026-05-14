import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Form, Modal, Badge, Tabs, Tab } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Upload, FileText, Code, Clock, AlertTriangle, CheckCircle, Search } from 'lucide-react';
import api from '../services/api';
import { toast } from 'react-toastify';

const AssignmentPage = () => {
    const [assignments, setAssignments] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedAssignment, setSelectedAssignment] = useState(null);
    const [file, setFile] = useState(null);
    const [codeContent, setCodeContent] = useState('');
    const [submitType, setSubmitType] = useState('file');
    const [loading, setLoading] = useState(false);
    const [submissions, setSubmissions] = useState({});

    useEffect(() => {
        fetchAssignments();
        fetchMySubmissions();
    }, []);

    const fetchAssignments = async () => {
        try {
            const { data } = await api.get('/assignments');
            setAssignments(data);
        } catch (error) {
            toast.error('Failed to load assignments');
        }
    };

    const fetchMySubmissions = async () => {
        try {
            const { data } = await api.get('/assignments/submissions/my');
            const subMap = {};
            data.forEach(s => subMap[s.assignment._id || s.assignment] = s);
            setSubmissions(subMap);
        } catch (error) {
            console.error('Submissions fetch failed');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData();
        formData.append('assignmentId', selectedAssignment._id);
        if (submitType === 'file' && file) formData.append('file', file);
        if (submitType === 'code') formData.append('codeContent', codeContent);

        try {
            await api.post('/assignments/submit', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success('Assignment submitted with plagiarism check!');
            setShowModal(false);
            fetchMySubmissions();
        } catch (error) {
            toast.error('Submission failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-5">
            <div className="mb-4">
                <h3 className="fw-bold text-white">Engineering Assignments</h3>
                <p className="text-white-50">Submit your lab records, theory reports, and coding solutions here.</p>
            </div>

            <Row className="g-4">
                {assignments.map((assignment) => {
                    const submission = submissions[assignment._id];
                    return (
                        <Col key={assignment._id} lg={6}>
                            <Card className="glass-card border-0 p-4 h-100">
                                <div className="d-flex justify-content-between mb-3 align-items-start">
                                    <div>
                                        <Badge bg="primary" className="bg-opacity-10 text-primary mb-2 me-2">{assignment.subject}</Badge>
                                        <Badge bg="info" className="bg-opacity-10 text-info mb-2">{assignment.category}</Badge>
                                    </div>
                                    <span className="text-white-50 x-small d-flex align-items-center mt-1">
                                        <Clock size={14} className="me-1" /> Due: {new Date(assignment.dueDate).toLocaleDateString()}
                                    </span>
                                </div>
                                <h5 className="fw-bold text-white mb-2">{assignment.title}</h5>
                                <p className="text-white-50 small mb-4">{assignment.description}</p>
                                
                                <div className="d-flex align-items-center justify-content-between mt-auto pt-3 border-top border-white border-opacity-10">
                                    <div className="marks-info">
                                        <div className="x-small text-white-50">Marks Weightage</div>
                                        <div className="fw-bold text-white">{assignment.totalMarks} Points</div>
                                    </div>
                                    
                                    {submission ? (
                                        <div className="text-end">
                                            <Badge bg={submission.status === 'Graded' ? 'success' : 'warning'} className="bg-opacity-10 p-2 mb-2">
                                                {submission.status === 'Graded' ? `Scored: ${submission.marks}/${assignment.totalMarks}` : 'Grading Pending'}
                                            </Badge>
                                            <div className="x-small text-white-50">
                                                Plagiarism Score: <span className={submission.plagiarismScore > 30 ? 'text-danger' : 'text-success'}>
                                                    {submission.plagiarismScore}%
                                                </span>
                                            </div>
                                        </div>
                                    ) : (
                                        <Button 
                                            className="btn-primary-premium px-4"
                                            onClick={() => {
                                                setSelectedAssignment(assignment);
                                                setShowModal(true);
                                            }}
                                        >
                                            <Upload size={16} className="me-2" /> Submit Work
                                        </Button>
                                    )}
                                </div>
                            </Card>
                        </Col>
                    );
                })}
            </Row>

            <Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg" contentClassName="glass-card text-white border-0">
                <Modal.Header closeButton closeVariant="white" className="border-white border-opacity-10">
                    <Modal.Title className="fs-5">Submit: {selectedAssignment?.title}</Modal.Title>
                </Modal.Header>
                <Modal.Body className="p-4">
                    <Tabs
                        activeKey={submitType}
                        onSelect={(k) => setSubmitType(k)}
                        className="mb-4 premium-tabs"
                    >
                        <Tab eventKey="file" title={<span><FileText size={16} className="me-2" /> File Upload</span>}>
                            <div className="p-4 rounded-4 border-dashed text-center" style={{ border: '2px dashed rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)' }}>
                                <input type="file" id="assignFile" hidden onChange={(e) => setFile(e.target.files[0])} />
                                <label htmlFor="assignFile" className="cursor-pointer py-3">
                                    <Upload size={40} className="text-primary mb-3" />
                                    <h6 className="mb-1">{file ? file.name : 'Choose PDF/Doc File'}</h6>
                                    <p className="text-white-50 x-small">Max size 20MB. AI scanner will run on upload.</p>
                                </label>
                            </div>
                        </Tab>
                        <Tab eventKey="code" title={<span><Code size={16} className="me-2" /> Direct Code</span>}>
                            <Form.Control 
                                as="textarea"
                                rows={8}
                                className="glass-input font-monospace small"
                                placeholder="Paste your source code or theory response here..."
                                value={codeContent}
                                onChange={(e) => setCodeContent(e.target.value)}
                            />
                        </Tab>
                    </Tabs>
                    
                    <div className="bg-warning bg-opacity-10 border border-warning border-opacity-20 p-3 rounded-4 mb-4">
                        <div className="d-flex align-items-center text-warning small fw-bold">
                            <AlertTriangle size={16} className="me-2" />
                            Plagiarism Warning
                        </div>
                        <div className="x-small text-white-50 mt-1">
                            Your submission will be cross-referenced with all students and online repositories. Scores above 30% will be flagged for review.
                        </div>
                    </div>

                    <Button 
                        className="btn-primary-premium w-100 py-3" 
                        onClick={handleSubmit}
                        disabled={loading || (submitType === 'file' && !file) || (submitType === 'code' && !codeContent)}
                    >
                        {loading ? 'Analyzing & Uploading...' : 'Confirm Final Submission'}
                    </Button>
                </Modal.Body>
            </Modal>
        </motion.div>
    );
};

export default AssignmentPage;
