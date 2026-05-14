import React, { useState } from 'react';
import { Row, Col, Card, Form, Button, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Rocket, Target, Award, ShieldAlert, Plus, Save } from 'lucide-react';
import api from '../services/api';
import { toast } from 'react-toastify';

const TEST_TYPES = ['Aptitude', 'Technical', 'Coding', 'Placement'];

const MockTestManagement = () => {
    const [title, setTitle] = useState('');
    const [type, setType] = useState('Technical');
    const [subject, setSubject] = useState('');
    const [duration, setDuration] = useState(60);
    const [questions, setQuestions] = useState([
        { questionText: '', options: ['', '', '', ''], correctAnswer: 0, section: 'Technical' }
    ]);

    const addQuestion = () => {
        setQuestions([...questions, { questionText: '', options: ['', '', '', ''], correctAnswer: 0, section: type }]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/mock-tests', { title, type, subject, duration, questions });
            toast.success('Mock Test Published!');
            setTitle('');
            setQuestions([{ questionText: '', options: ['', '', '', ''], correctAnswer: 0, section: type }]);
        } catch (error) {
            toast.error('Failed to publish mock test');
        }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-5">
            <div className="mb-4">
                <h3 className="fw-bold text-white">Placement Mock Test Builder</h3>
                <p className="text-white-50">Design professional-grade mock tests with anti-cheat and section management.</p>
            </div>

            <Row className="g-4">
                <Col lg={4}>
                    <Card className="glass-card border-0 p-4 mb-4">
                        <h5 className="text-white mb-4">Test Configuration</h5>
                        <Form.Group className="mb-3">
                            <Form.Label className="text-white-50 small">Test Title</Form.Label>
                            <Form.Control className="glass-input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. TCS Ninja Mock Test 1" />
                        </Form.Group>
                        <Row className="g-3 mb-3">
                            <Col md={6}>
                                <Form.Label className="text-white-50 small">Category</Form.Label>
                                <Form.Select className="glass-input" value={type} onChange={(e) => setType(e.target.value)}>
                                    {TEST_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                                </Form.Select>
                            </Col>
                            <Col md={6}>
                                <Form.Label className="text-white-50 small">Duration (Min)</Form.Label>
                                <Form.Control type="number" className="glass-input" value={duration} onChange={(e) => setDuration(e.target.value)} />
                            </Col>
                        </Row>
                        <Form.Group className="mb-4">
                            <Form.Label className="text-white-50 small">Related Subject</Form.Label>
                            <Form.Control className="glass-input" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="e.g. Core Java" />
                        </Form.Group>
                        <Button className="btn-primary-premium w-100 py-3" onClick={handleSubmit}>
                            <Rocket size={18} className="me-2" /> Launch Mock Test
                        </Button>
                    </Card>

                    <Card className="glass-card border-0 p-4">
                        <h5 className="text-white mb-4">Anti-Cheat Controls</h5>
                        <div className="d-grid gap-3 small text-white-50">
                            <div className="d-flex justify-content-between align-items-center">
                                <span>Tab Switch Detection</span>
                                <Badge bg="success" className="bg-opacity-10 text-success">Active</Badge>
                            </div>
                            <div className="d-flex justify-content-between align-items-center">
                                <span>Randomized Questions</span>
                                <Badge bg="success" className="bg-opacity-10 text-success">Active</Badge>
                            </div>
                            <div className="d-flex justify-content-between align-items-center">
                                <span>Timer Sync Control</span>
                                <Badge bg="success" className="bg-opacity-10 text-success">Active</Badge>
                            </div>
                        </div>
                    </Card>
                </Col>

                <Col lg={8}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="text-white mb-0">Test Questions ({questions.length})</h5>
                        <Button variant="outline-primary" size="sm" onClick={addQuestion}>
                            <Plus size={16} className="me-1" /> Add Multi-Section Q
                        </Button>
                    </div>

                    {questions.map((q, qIndex) => (
                        <Card key={qIndex} className="glass-card border-0 p-4 mb-3">
                            <div className="d-flex justify-content-between mb-3">
                                <Badge bg="info" className="bg-opacity-10 text-info">Q{qIndex + 1} - {type} Section</Badge>
                            </div>
                            <Form.Control 
                                as="textarea" 
                                className="glass-input mb-3" 
                                placeholder="Enter technical/aptitude question..."
                                value={q.questionText}
                                onChange={(e) => {
                                    const updated = [...questions];
                                    updated[qIndex].questionText = e.target.value;
                                    setQuestions(updated);
                                }}
                            />
                            <Row className="g-3">
                                {q.options.map((opt, oIndex) => (
                                    <Col md={6} key={oIndex}>
                                        <Form.Check 
                                            type="radio" 
                                            label={<Form.Control size="sm" className="glass-input bg-transparent border-0 text-white" placeholder={`Option ${oIndex+1}`} value={opt} onChange={(e) => {
                                                const updated = [...questions];
                                                updated[qIndex].options[oIndex] = e.target.value;
                                                setQuestions(updated);
                                            }} />}
                                            name={`correct-${qIndex}`}
                                            checked={q.correctAnswer === oIndex}
                                            onChange={() => {
                                                const updated = [...questions];
                                                updated[qIndex].correctAnswer = oIndex;
                                                setQuestions(updated);
                                            }}
                                            className="text-white-50"
                                        />
                                    </Col>
                                ))}
                            </Row>
                        </Card>
                    ))}
                </Col>
            </Row>
        </motion.div>
    );
};

export default MockTestManagement;
