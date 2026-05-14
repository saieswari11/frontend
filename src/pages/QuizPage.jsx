import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Badge, Modal, ProgressBar } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Clock, Trophy, CheckCircle, HelpCircle, ChevronRight, ChevronLeft, Save } from 'lucide-react';
import api from '../services/api';
import { toast } from 'react-toastify';

const QuizPage = () => {
    const [quizzes, setQuizzes] = useState([]);
    const [activeQuiz, setActiveQuiz] = useState(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(0);
    const [isStarted, setIsStarted] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [results, setResults] = useState(null);

    useEffect(() => {
        fetchQuizzes();
    }, []);

    const fetchQuizzes = async () => {
        try {
            const { data } = await api.get('/quizzes');
            setQuizzes(data);
        } catch (error) {
            toast.error('Failed to load assessments');
        }
    };

    const startQuiz = (quiz) => {
        setActiveQuiz(quiz);
        setTimeLeft(quiz.duration * 60);
        setIsStarted(true);
        setAnswers({});
        setCurrentStep(0);
    };

    useEffect(() => {
        let timer;
        if (isStarted && timeLeft > 0) {
            timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        } else if (timeLeft === 0 && isStarted) {
            submitQuiz();
        }
        return () => clearInterval(timer);
    }, [isStarted, timeLeft]);

    const handleAnswerSelect = (qIndex, oIndex) => {
        setAnswers(prev => ({ ...prev, [qIndex]: oIndex }));
    };

    const submitQuiz = async () => {
        setIsStarted(false);
        try {
            const formattedAnswers = Object.keys(answers).map(key => ({
                questionIndex: parseInt(key),
                selectedOption: answers[key]
            }));
            const { data } = await api.post(`/quizzes/${activeQuiz._id}/submit`, { answers: formattedAnswers });
            setResults(data);
            setShowResults(true);
            fetchQuizzes();
        } catch (error) {
            toast.error('Submission failed');
        }
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    if (isStarted && activeQuiz) {
        const question = activeQuiz.questions[currentStep];
        return (
            <div className="quiz-interface vh-100 position-fixed top-0 start-0 w-100 bg-dark z-index-2000 p-4 overflow-auto">
                <div className="container py-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="text-white fw-bold m-0">{activeQuiz.title}</h4>
                        <div className={`badge fs-5 p-3 d-flex align-items-center ${timeLeft < 60 ? 'bg-danger animate-pulse' : 'bg-primary bg-opacity-25 text-primary'}`}>
                            <Clock size={20} className="me-2" /> {formatTime(timeLeft)}
                        </div>
                    </div>

                    <ProgressBar 
                        now={(currentStep + 1) / activeQuiz.questions.length * 100} 
                        className="mb-5 bg-white bg-opacity-5" 
                        style={{ height: '6px' }}
                    />

                    <Row className="justify-content-center">
                        <Col lg={8}>
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentStep}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                >
                                    <Card className="glass-card border-0 p-5 mb-4">
                                        <div className="text-white-50 small mb-2">Question {currentStep + 1} of {activeQuiz.questions.length}</div>
                                        <h4 className="text-white mb-5">{question.questionText}</h4>
                                        
                                        <div className="d-grid gap-3">
                                            {question.options.map((option, idx) => (
                                                <button
                                                    key={idx}
                                                    className={`option-button p-4 text-start rounded-4 border-0 transition-all ${answers[currentStep] === idx ? 'bg-primary text-white shadow-lg' : 'bg-white bg-opacity-5 text-white-50 hover-glass'}`}
                                                    onClick={() => handleAnswerSelect(currentStep, idx)}
                                                >
                                                    <span className="me-3 fw-bold">{String.fromCharCode(65 + idx)}.</span>
                                                    {option}
                                                </button>
                                            ))}
                                        </div>
                                    </Card>
                                </motion.div>
                            </AnimatePresence>

                            <div className="d-flex justify-content-between">
                                <Button 
                                    variant="link" 
                                    className="text-white-50"
                                    disabled={currentStep === 0}
                                    onClick={() => setCurrentStep(prev => prev - 1)}
                                >
                                    <ChevronLeft size={20} className="me-2" /> Previous Question
                                </Button>
                                {currentStep === activeQuiz.questions.length - 1 ? (
                                    <Button className="btn-primary-premium px-5 py-3" onClick={submitQuiz}>
                                        <Save size={20} className="me-2" /> Final Submit
                                    </Button>
                                ) : (
                                    <Button className="btn-primary-premium px-5 py-3" onClick={() => setCurrentStep(prev => prev + 1)}>
                                        Next Question <ChevronRight size={20} className="ms-2" />
                                    </Button>
                                )}
                            </div>
                        </Col>
                    </Row>
                </div>
            </div>
        );
    }

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-5">
            <div className="mb-4">
                <h3 className="fw-bold text-white">Assessment Hub</h3>
                <p className="text-white-50">Sharpen your engineering skills with subject-specific quizzes.</p>
            </div>

            <Row className="g-4 mb-5">
                <Col md={4}><Card className="glass-card border-0 p-4 text-center">
                    <Trophy size={40} className="text-warning mb-3 mx-auto" />
                    <h3 className="text-white">850</h3>
                    <p className="text-white-50 small mb-0">XP Earned</p>
                </Card></Col>
                <Col md={4}><Card className="glass-card border-0 p-4 text-center">
                    <CheckCircle size={40} className="text-success mb-3 mx-auto" />
                    <h3 className="text-white">12</h3>
                    <p className="text-white-50 small mb-0">Quizzes Passed</p>
                </Card></Col>
                <Col md={4}><Card className="glass-card border-0 p-4 text-center">
                    <HelpCircle size={40} className="text-info mb-3 mx-auto" />
                    <h3 className="text-white">92%</h3>
                    <p className="text-white-50 small mb-0">Rank percentile</p>
                </Card></Col>
            </Row>

            <h5 className="text-white mb-4">Upcoming Assessments</h5>
            <Row className="g-4">
                {quizzes.map((quiz) => (
                    <Col key={quiz._id} lg={6}>
                        <Card className="glass-card border-0 p-4">
                            <div className="d-flex justify-content-between align-items-start mb-3">
                                <div>
                                    <h6 className="fw-bold text-white mb-1">{quiz.title}</h6>
                                    <span className="text-white-50 small">{quiz.duration} Mins • {quiz.questions.length} Questions</span>
                                </div>
                                <Badge bg="primary" className="bg-opacity-10 text-primary">{quiz.subject}</Badge>
                            </div>
                            <Button className="btn-primary-premium w-100 mt-2" onClick={() => startQuiz(quiz)}>
                                <Play size={16} className="me-2" /> Attempt Now
                            </Button>
                        </Card>
                    </Col>
                ))}
            </Row>

            <Modal show={showResults} onHide={() => setShowResults(false)} centered contentClassName="glass-card text-white border-0">
                <Modal.Body className="p-5 text-center">
                    <Trophy size={80} className="text-warning mb-4" />
                    <h2 className="fw-bold">Quiz Completed!</h2>
                    <p className="text-white-50 mb-4">Great effort! Your score is analyzed below.</p>
                    <div className="fs-1 fw-bold text-primary mb-2">{results?.score}%</div>
                    <div className="badge bg-success bg-opacity-10 text-success p-2 mb-5">
                        Pass Status: {results?.passed ? 'QUALIFIED' : 'NOT QUALIFIED'}
                    </div>
                    <Button className="btn-primary-premium w-100 py-3" onClick={() => setShowResults(false)}>
                        Back to Hub
                    </Button>
                </Modal.Body>
            </Modal>
        </motion.div>
    );
};

export default QuizPage;
