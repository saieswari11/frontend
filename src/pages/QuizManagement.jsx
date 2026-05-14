import React, { useState } from 'react';
import { Row, Col, Card, Form, Button, Accordion } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Plus, Trash2, Save, HelpCircle, List } from 'lucide-react';
import api from '../services/api';
import { toast } from 'react-toastify';

const CSE_SUBJECTS = ['Data Structures', 'Java', 'Python', 'DBMS', 'OS', 'AI', 'ML'];

const QuizManagement = () => {
    const [title, setTitle] = useState('');
    const [subject, setSubject] = useState(CSE_SUBJECTS[0]);
    const [duration, setDuration] = useState(30);
    const [questions, setQuestions] = useState([
        { questionText: '', options: ['', '', '', ''], correctAnswer: 0, explanation: '' }
    ]);

    const addQuestion = () => {
        setQuestions([...questions, { questionText: '', options: ['', '', '', ''], correctAnswer: 0, explanation: '' }]);
    };

    const removeQuestion = (index) => {
        setQuestions(questions.filter((_, i) => i !== index));
    };

    const handleQuestionChange = (index, field, value) => {
        const updated = [...questions];
        updated[index][field] = value;
        setQuestions(updated);
    };

    const handleOptionChange = (qIndex, oIndex, value) => {
        const updated = [...questions];
        updated[qIndex].options[oIndex] = value;
        setQuestions(updated);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/quizzes', { title, subject, duration, questions });
            toast.success('Quiz published successfully!');
            setTitle('');
            setQuestions([{ questionText: '', options: ['', '', '', ''], correctAnswer: 0, explanation: '' }]);
        } catch (error) {
            toast.error('Failed to publish quiz');
        }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="fw-bold text-white">Quiz Management</h3>
                    <p className="text-white-50">Create and manage multi-choice assessments for students.</p>
                </div>
                <Button className="btn-primary-premium">View Results Leaderboard</Button>
            </div>

            <Row className="g-4">
                <Col lg={4}>
                    <Card className="glass-card border-0 p-4 sticky-top" style={{ top: '100px' }}>
                        <h5 className="text-white mb-4">Quiz Settings</h5>
                        <Form.Group className="mb-3">
                            <Form.Label className="text-white-50 small">Quiz Title</Form.Label>
                            <Form.Control 
                                className="glass-input" 
                                placeholder="e.g. Unit 1: Data Structures Quiz"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label className="text-white-50 small">Subject</Form.Label>
                            <Form.Select className="glass-input" value={subject} onChange={(e) => setSubject(e.target.value)}>
                                {CSE_SUBJECTS.map(sub => <option key={sub} value={sub}>{sub}</option>)}
                            </Form.Select>
                        </Form.Group>
                        <Form.Group className="mb-4">
                            <Form.Label className="text-white-50 small">Duration (Minutes)</Form.Label>
                            <Form.Control 
                                type="number"
                                className="glass-input" 
                                value={duration}
                                onChange={(e) => setDuration(e.target.value)}
                            />
                        </Form.Group>
                        <Button className="btn-primary-premium w-100 py-3" onClick={handleSubmit}>
                            <Save size={18} className="me-2" /> Publish Quiz
                        </Button>
                    </Card>
                </Col>

                <Col lg={8}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="text-white mb-0">Questions ({questions.length})</h5>
                        <Button variant="outline-primary" size="sm" onClick={addQuestion}>
                            <Plus size={16} className="me-1" /> Add Question
                        </Button>
                    </div>

                    {questions.map((q, qIndex) => (
                        <Card key={qIndex} className="glass-card border-0 p-4 mb-3">
                            <div className="d-flex justify-content-between align-items-start mb-3">
                                <Badge bg="primary" className="bg-opacity-10 text-primary p-2">Question {qIndex + 1}</Badge>
                                {questions.length > 1 && (
                                    <Button variant="link" className="text-danger p-0" onClick={() => removeQuestion(qIndex)}>
                                        <Trash2 size={18} />
                                    </Button>
                                )}
                            </div>
                            <Form.Group className="mb-3">
                                <Form.Control 
                                    as="textarea"
                                    rows={2}
                                    className="glass-input border-0 bg-white bg-opacity-5" 
                                    placeholder="Enter your question here..."
                                    value={q.questionText}
                                    onChange={(e) => handleQuestionChange(qIndex, 'questionText', e.target.value)}
                                />
                            </Form.Group>
                            <Row className="g-3">
                                {q.options.map((opt, oIndex) => (
                                    <Col md={6} key={oIndex}>
                                        <InputGroup>
                                            <InputGroup.Radio 
                                                name={`correct-${qIndex}`} 
                                                checked={q.correctAnswer === oIndex}
                                                onChange={() => handleQuestionChange(qIndex, 'correctAnswer', oIndex)}
                                            />
                                            <Form.Control 
                                                className="glass-input" 
                                                placeholder={`Option ${oIndex + 1}`}
                                                value={opt}
                                                onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                                            />
                                        </InputGroup>
                                    </Col>
                                ))}
                            </Row>
                            <Form.Group className="mt-3">
                                <Form.Label className="text-white-50 x-small">Explanation (Optional)</Form.Label>
                                <Form.Control 
                                    className="glass-input small" 
                                    placeholder="Why is this answer correct?"
                                    value={q.explanation}
                                    onChange={(e) => handleQuestionChange(qIndex, 'explanation', e.target.value)}
                                />
                            </Form.Group>
                        </Card>
                    ))}
                </Col>
            </Row>
        </motion.div>
    );
};

export default QuizManagement;
