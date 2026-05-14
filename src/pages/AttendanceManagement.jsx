import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Form, Button, Table, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Users, CheckCircle, XCircle, Calendar, Search, Save } from 'lucide-react';
import api from '../services/api';
import { toast } from 'react-toastify';

const CSE_SUBJECTS = ['Data Structures', 'Java', 'Python', 'DBMS', 'OS', 'AI', 'ML'];

const AttendanceManagement = () => {
    const [students, setStudents] = useState([]);
    const [subject, setSubject] = useState(CSE_SUBJECTS[0]);
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendanceData, setAttendanceData] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const { data } = await api.get('/auth/students'); // Need to implement this endpoint
            setStudents(data);
            // Initialize attendance data
            const initialData = {};
            data.forEach(s => initialData[s._id] = 'Present');
            setAttendanceData(initialData);
        } catch (error) {
            console.error('Fetch students failed');
        }
    };

    const toggleAttendance = (id) => {
        setAttendanceData(prev => ({
            ...prev,
            [id]: prev[id] === 'Present' ? 'Absent' : 'Present'
        }));
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            const promises = Object.entries(attendanceData).map(([studentId, status]) => 
                api.post('/attendance', { studentId, subject, date, status, semester: '6' })
            );
            await Promise.all(promises);
            toast.success('Attendance saved for all students!');
        } catch (error) {
            toast.error('Failed to save attendance');
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-5">
            <div className="mb-4">
                <h3 className="fw-bold text-white">Attendance Management</h3>
                <p className="text-white-50">Mark daily attendance for students based on subjects.</p>
            </div>

            <Card className="glass-card border-0 p-4 mb-4">
                <Row className="g-3 align-items-end">
                    <Col md={4}>
                        <Form.Label className="text-white-50 small">Select Subject</Form.Label>
                        <Form.Select className="glass-input" value={subject} onChange={(e) => setSubject(e.target.value)}>
                            {CSE_SUBJECTS.map(sub => <option key={sub} value={sub}>{sub}</option>)}
                        </Form.Select>
                    </Col>
                    <Col md={3}>
                        <Form.Label className="text-white-50 small">Date</Form.Label>
                        <Form.Control type="date" className="glass-input" value={date} onChange={(e) => setDate(e.target.value)} />
                    </Col>
                    <Col md={3}>
                        <Form.Label className="text-white-50 small">Section</Form.Label>
                        <Form.Select className="glass-input">
                            <option>Section A</option>
                            <option>Section B</option>
                        </Form.Select>
                    </Col>
                    <Col md={2}>
                        <Button className="btn-primary-premium w-100 py-2" onClick={handleSave} disabled={loading}>
                            <Save size={18} className="me-2" /> {loading ? 'Saving...' : 'Save All'}
                        </Button>
                    </Col>
                </Row>
            </Card>

            <Card className="glass-card border-0 p-0 overflow-hidden">
                <div className="p-4 border-bottom border-white border-opacity-10 d-flex justify-content-between align-items-center">
                    <h5 className="mb-0 text-white">Student List ({students.length})</h5>
                    <div className="d-flex gap-3">
                        <Badge bg="success" className="bg-opacity-10 text-success p-2 cursor-pointer" onClick={() => {
                            const allPresent = {}; students.forEach(s => allPresent[s._id] = 'Present'); setAttendanceData(allPresent);
                        }}>Mark All Present</Badge>
                        <Badge bg="danger" className="bg-opacity-10 text-danger p-2 cursor-pointer" onClick={() => {
                            const allAbsent = {}; students.forEach(s => allAbsent[s._id] = 'Absent'); setAttendanceData(allAbsent);
                        }}>Mark All Absent</Badge>
                    </div>
                </div>
                <Table responsive className="text-white mb-0 premium-table">
                    <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                            <th className="ps-4 border-0 py-3">Student Name</th>
                            <th className="border-0 py-3">Email</th>
                            <th className="border-0 py-3">Roll No</th>
                            <th className="text-center border-0 py-3">Status</th>
                            <th className="text-center border-0 py-3 pe-4">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((student) => (
                            <tr key={student._id} className="border-bottom border-white border-opacity-10 align-middle">
                                <td className="ps-4 py-3 fw-bold">{student.name}</td>
                                <td className="py-3 text-white-50">{student.email}</td>
                                <td className="py-3">CSE-{student._id.slice(-4).toUpperCase()}</td>
                                <td className="text-center py-3">
                                    <Badge 
                                        bg={attendanceData[student._id] === 'Present' ? 'success' : 'danger'}
                                        className="bg-opacity-25"
                                        style={{ color: attendanceData[student._id] === 'Present' ? '#10b981' : '#ef4444' }}
                                    >
                                        {attendanceData[student._id]}
                                    </Badge>
                                </td>
                                <td className="text-center py-3 pe-4">
                                    <Button 
                                        variant="link" 
                                        className={`p-0 ${attendanceData[student._id] === 'Present' ? 'text-danger' : 'text-success'}`}
                                        onClick={() => toggleAttendance(student._id)}
                                    >
                                        {attendanceData[student._id] === 'Present' ? <XCircle size={24} /> : <CheckCircle size={24} />}
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </Card>
        </motion.div>
    );
};

export default AttendanceManagement;
