import React, { useEffect, useState } from 'react';
import { Row, Col, Card, ProgressBar } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { 
    Users, FileText, CheckCircle, Clock, 
    BookOpen, Video, Award, TrendingUp 
} from 'lucide-react';
import { 
    Chart as ChartJS, 
    CategoryScale, 
    LinearScale, 
    PointElement, 
    LineElement, 
    BarElement,
    Title, 
    Tooltip, 
    Legend,
    ArcElement
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale, LinearScale, PointElement, LineElement, 
    BarElement, Title, Tooltip, Legend, ArcElement
);

const FacultyDashboard = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => setLoading(false), 1000);
    }, []);

    const stats = [
        { label: 'Total Students', value: '450', icon: <Users size={20} />, color: '#3b82f6', trend: '+12%' },
        { label: 'Active Courses', value: '8', icon: <BookOpen size={20} />, color: '#10b981', trend: 'Stable' },
        { label: 'Submissions', value: '128', icon: <FileText size={20} />, color: '#f59e0b', trend: '+24%' },
        { label: 'Average Quiz Score', value: '76%', icon: <Award size={20} />, color: '#8b5cf6', trend: '+5%' },
    ];

    const attendanceData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        datasets: [{
            label: 'Attendance %',
            data: [85, 88, 92, 87, 90, 82],
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            fill: true,
            tension: 0.4
        }]
    };

    const performanceData = {
        labels: ['DSA', 'DBMS', 'OS', 'Java', 'Python', 'AI'],
        datasets: [{
            label: 'Avg Score',
            data: [65, 78, 82, 70, 85, 72],
            backgroundColor: [
                'rgba(59, 130, 246, 0.6)',
                'rgba(16, 185, 129, 0.6)',
                'rgba(245, 158, 11, 0.6)',
                'rgba(139, 92, 246, 0.6)',
                'rgba(236, 72, 153, 0.6)',
                'rgba(20, 184, 166, 0.6)'
            ],
            borderWidth: 0
        }]
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
            className="pb-5"
        >
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="fw-bold text-white mb-1">Faculty Intelligence Hub</h3>
                    <p className="text-white-50">Real-time CSE Department Analytics & Student Progress Tracking</p>
                </div>
                <button className="btn btn-primary-premium">Generate Semester Report</button>
            </div>

            {/* Quick Stats */}
            <Row className="g-4 mb-5">
                {stats.map((stat, index) => (
                    <Col key={index} lg={3} md={6}>
                        <Card className="glass-card border-0 p-4 h-100">
                            <div className="d-flex justify-content-between align-items-start mb-3">
                                <div className="p-3 rounded-4" style={{ background: `${stat.color}20`, color: stat.color }}>
                                    {stat.icon}
                                </div>
                                <span className={`small fw-bold ${stat.trend.startsWith('+') ? 'text-success' : 'text-white-50'}`}>
                                    {stat.trend}
                                </span>
                            </div>
                            <div className="text-white-50 small mb-1">{stat.label}</div>
                            <div className="fs-3 fw-bold text-white">{stat.value}</div>
                        </Card>
                    </Col>
                ))}
            </Row>

            <Row className="g-4">
                {/* Attendance Chart */}
                <Col lg={8}>
                    <Card className="glass-card border-0 p-4 mb-4 h-100">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h5 className="mb-0 text-white">Weekly Attendance Trends</h5>
                            <select className="glass-input bg-transparent border-secondary text-white-50 small rounded px-2 py-1">
                                <option>Semester 6 - Section A</option>
                                <option>Semester 6 - Section B</option>
                            </select>
                        </div>
                        <div style={{ height: '300px' }}>
                            <Line data={attendanceData} options={{ maintainAspectRatio: false, scales: { y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' } }, x: { grid: { display: false } } }, plugins: { legend: { display: false } } }} />
                        </div>
                    </Card>
                </Col>

                {/* Task Checklist */}
                <Col lg={4}>
                    <Card className="glass-card border-0 p-4 h-100">
                        <h5 className="mb-4 text-white">Priority Actions</h5>
                        <div className="d-grid gap-3">
                            <div className="p-3 rounded-4 bg-white bg-opacity-5 border border-white border-opacity-10">
                                <div className="d-flex align-items-center mb-2">
                                    <Clock size={16} className="text-warning me-2" />
                                    <span className="small text-white-50">Due Today</span>
                                </div>
                                <div className="fw-bold mb-1">Evaluate DBMS Lab Submissions</div>
                                <ProgressBar now={65} variant="warning" style={{ height: '4px' }} />
                            </div>
                            <div className="p-3 rounded-4 bg-white bg-opacity-5 border border-white border-opacity-10">
                                <div className="d-flex align-items-center mb-2">
                                    <CheckCircle size={16} className="text-success me-2" />
                                    <span className="small text-white-50">Completed</span>
                                </div>
                                <div className="fw-bold mb-1">Publish Java MCQ Results</div>
                                <ProgressBar now={100} variant="success" style={{ height: '4px' }} />
                            </div>
                        </div>
                        <button className="btn btn-outline-light border-secondary w-100 mt-4 py-2">View All Tasks</button>
                    </Card>
                </Col>
            </Row>

            <Row className="g-4 mt-2">
                {/* Subject Performance */}
                <Col lg={6}>
                    <Card className="glass-card border-0 p-4">
                        <h5 className="mb-4 text-white">Subject-wise Performance</h5>
                        <div style={{ height: '300px' }}>
                            <Bar data={performanceData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
                        </div>
                    </Card>
                </Col>

                {/* Recent Content */}
                <Col lg={6}>
                    <Card className="glass-card border-0 p-4">
                        <h5 className="mb-4 text-white">Department Content Stream</h5>
                        <div className="stream-list">
                            {[
                                { title: 'Advanced AI Research Paper', type: 'Library', date: '2h ago', icon: <BookOpen size={16} /> },
                                { title: 'MERN Stack Video Lecture', type: 'Video', date: '5h ago', icon: <Video size={16} /> },
                                { title: 'OS Unit 3 Notes PDF', type: 'Material', date: 'Yesterday', icon: <FileText size={16} /> },
                            ].map((item, idx) => (
                                <div key={idx} className="d-flex align-items-center p-3 mb-3 rounded-4 hover-glass">
                                    <div className="p-2 rounded-3 bg-primary bg-opacity-10 text-primary me-3">
                                        {item.icon}
                                    </div>
                                    <div className="flex-grow-1">
                                        <div className="fw-bold text-white small">{item.title}</div>
                                        <div className="text-white-50" style={{ fontSize: '0.75rem' }}>{item.type} • {item.date}</div>
                                    </div>
                                    <button className="btn btn-link text-white-50 p-0"><TrendingUp size={16} /></button>
                                </div>
                            ))}
                        </div>
                    </Card>
                </Col>
            </Row>
        </motion.div>
    );
};

export default FacultyDashboard;
