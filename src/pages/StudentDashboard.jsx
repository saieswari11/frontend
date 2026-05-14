import React, { useEffect, useState, useContext } from 'react';
import { Row, Col, Card, ProgressBar, Badge, Modal } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    BookOpen, CheckSquare, Award, PieChart, 
    Bell, Zap, Play, FileText, ArrowRight, Info
} from 'lucide-react';
import { 
    Chart as ChartJS, CategoryScale, LinearScale, 
    PointElement, LineElement, BarElement, 
    Title, Tooltip, Legend, ArcElement 
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

ChartJS.register(
    CategoryScale, LinearScale, PointElement, LineElement, 
    BarElement, Title, Tooltip, Legend, ArcElement
);

const StudentDashboard = () => {
    const { user } = useContext(AuthContext);
    const [notifications, setNotifications] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);
    const [stats, setStats] = useState([
        { label: 'Courses', value: '6', icon: <BookOpen size={20} />, color: '#3b82f6' },
        { label: 'Pending', value: '4', icon: <Zap size={20} />, color: '#f59e0b' },
        { label: 'Marks Avg', value: '84%', icon: <Award size={20} />, color: '#10b981' },
        { label: 'Attendance', value: '88%', icon: <PieChart size={20} />, color: '#8b5cf6' },
    ]);

    useEffect(() => {
        fetchNotifications();
    }, []);

    const fetchNotifications = async () => {
        try {
            const { data } = await api.get('/notifications/my');
            setNotifications(data);
        } catch (error) {
            console.error('Failed to fetch notifications');
        }
    };

    const attendanceSummary = {
        labels: ['Present', 'Absent'],
        datasets: [{
            data: [88, 12],
            backgroundColor: ['#10b981', 'rgba(239, 68, 68, 0.2)'],
            borderWidth: 0,
        }]
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="fw-bold text-white mb-1">Student Learning Hub</h3>
                    <p className="text-white-50">Welcome back, {user?.name || 'Scholar'}! Your CSE journey is 65% complete this semester.</p>
                </div>
                <div className="d-flex gap-2">
                    <button 
                        className="btn btn-glass-dark position-relative p-2 rounded-circle"
                        onClick={() => setShowNotifications(true)}
                    >
                        <Bell size={20} className="text-white-50" />
                        {notifications.some(n => !n.isRead) && (
                            <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle"></span>
                        )}
                    </button>
                    <button className="btn btn-primary-premium">Continue Learning</button>
                </div>
            </div>

            <Row className="g-4 mb-5">
                {stats.map((stat, index) => (
                    <Col key={index} lg={3} md={6}>
                        <Card className="glass-card border-0 p-4">
                            <div className="d-flex align-items-center">
                                <div className="p-3 rounded-4 me-3" style={{ background: `${stat.color}20`, color: stat.color }}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <div className="text-white-50 small">{stat.label}</div>
                                    <div className="fs-4 fw-bold text-white">{stat.value}</div>
                                </div>
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>

            <Row className="g-4">
                <Col lg={8}>
                    <Card className="glass-card border-0 p-4 mb-4">
                        <h5 className="text-white mb-4">Course Progress Analytics</h5>
                        <div className="d-grid gap-4">
                            {[
                                { name: 'Data Structures', prog: 75 },
                                { name: 'Database Systems', prog: 45 },
                                { name: 'Operating Systems', prog: 90 }
                            ].map((sub) => (
                                <div key={sub.name}>
                                    <div className="d-flex justify-content-between mb-2">
                                        <span className="text-white small fw-bold">{sub.name}</span>
                                        <span className="text-white-50 small">{sub.prog}%</span>
                                    </div>
                                    <ProgressBar now={sub.prog} variant="primary" style={{ height: '8px' }} className="bg-white bg-opacity-5" />
                                </div>
                            ))}
                        </div>
                        <button className="btn btn-link text-primary p-0 mt-4 small d-flex align-items-center">
                            View Detailed Curriculum <ArrowRight size={16} className="ms-1" />
                        </button>
                    </Card>

                    <Card className="glass-card border-0 p-4">
                        <h5 className="text-white mb-4">Upcoming Assessments</h5>
                        <div className="d-grid gap-3">
                            {[
                                { title: 'Mid-Term MCQ Quiz', sub: 'Java Programming', date: 'In 2 hours', type: 'Quiz', color: 'warning' },
                                { title: 'DBMS Lab Assignment', sub: 'SQL Queries', date: 'Tomorrow', type: 'Assignment', color: 'danger' },
                                { title: 'Technical Mock Interview', sub: 'Placement Cell', date: 'May 18', type: 'Test', color: 'info' },
                            ].map((item, idx) => (
                                <div key={idx} className="d-flex align-items-center p-3 rounded-4 bg-white bg-opacity-5 border border-white border-opacity-10 transition-all hover-glass">
                                    <div className={`p-2 rounded-3 bg-${item.color} bg-opacity-10 text-${item.color} me-3`}>
                                        <CheckSquare size={18} />
                                    </div>
                                    <div className="flex-grow-1">
                                        <div className="text-white fw-bold small">{item.title}</div>
                                        <div className="text-white-50 x-small">{item.sub} • {item.date}</div>
                                    </div>
                                    <Badge bg={item.color} className="bg-opacity-25">{item.type}</Badge>
                                </div>
                            ))}
                        </div>
                    </Card>
                </Col>

                <Col lg={4}>
                    <Card className="glass-card border-0 p-4 mb-4">
                        <h5 className="text-white mb-4 text-center">Attendance Health</h5>
                        <div className="d-flex justify-content-center mb-4 position-relative" style={{ height: '180px' }}>
                            <Doughnut 
                                data={attendanceSummary} 
                                options={{ cutout: '75%', plugins: { legend: { display: false } }, maintainAspectRatio: false }} 
                            />
                            <div className="position-absolute translate-middle top-50 start-50 text-center" style={{ marginTop: '5px' }}>
                                <div className="fs-3 fw-bold text-white">88%</div>
                                <div className="x-small text-success fw-bold">HEALTHY</div>
                            </div>
                        </div>
                        <div className="d-flex justify-content-around small text-white-50">
                            <div><span className="dot bg-success me-1"></span> Present</div>
                            <div><span className="dot bg-danger opacity-25 me-1"></span> Absent</div>
                        </div>
                    </Card>

                    <Card className="glass-card border-0 p-4">
                        <h5 className="text-white mb-4">Resource Recommendations</h5>
                        <div className="d-grid gap-3">
                            <div className="p-3 rounded-4 hover-glass cursor-pointer border border-white border-opacity-5">
                                <div className="d-flex align-items-center">
                                    <Play size={20} className="text-primary me-3" />
                                    <div>
                                        <div className="text-white small fw-bold">React Native Course</div>
                                        <div className="text-white-50 x-small">6 Sections • 4.5h</div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-3 rounded-4 hover-glass cursor-pointer border border-white border-opacity-5">
                                <div className="d-flex align-items-center">
                                    <FileText size={20} className="text-info me-3" />
                                    <div>
                                        <div className="text-white small fw-bold">Cloud Computing PDF</div>
                                        <div className="text-white-50 x-small">Unit 2 • Full Notes</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>

            <Modal show={showNotifications} onHide={() => setShowNotifications(false)} centered contentClassName="glass-card border-0 text-white">
                <Modal.Header closeButton closeVariant="white" className="border-white border-opacity-10">
                    <Modal.Title className="fs-5">Recent Notifications</Modal.Title>
                </Modal.Header>
                <Modal.Body className="p-0 max-vh-50 overflow-auto">
                    {notifications.length > 0 ? (
                        notifications.map((n, i) => (
                            <div key={i} className={`p-3 border-bottom border-white border-opacity-5 ${!n.isRead ? 'bg-primary bg-opacity-5' : ''}`}>
                                <div className="d-flex align-items-start">
                                    <div className="p-2 bg-primary bg-opacity-10 rounded-3 me-3">
                                        <Info size={16} className="text-primary" />
                                    </div>
                                    <div>
                                        <div className="small fw-bold">{n.message}</div>
                                        <div className="x-small text-white-50">{new Date(n.createdAt).toLocaleString()}</div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="p-5 text-center text-white-50">No new notifications.</div>
                    )}
                </Modal.Body>
            </Modal>
        </motion.div>
    );
};

export default StudentDashboard;
