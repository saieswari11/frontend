import React, { useState, useContext } from 'react';
import { Form, Button, Container, Card, InputGroup, Row, Col } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaEye, FaEyeSlash, FaUser, FaLock, FaEnvelope, FaUserTag } from 'react-icons/fa';
import ParticleBackground from '../components/ParticleBackground';
import SparkleCursor from '../components/SparkleCursor';
import { toast } from 'react-toastify';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('Student');
    const [showPassword, setShowPassword] = useState(false);
    
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            return toast.error('Passwords do not match');
        }
        try {
            await register(name, email, password, role);
            toast.success('Registration successful! Welcome to the EMS Platform.');
            if (role === 'Faculty') navigate('/faculty');
            else navigate('/student');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '60px 0' }}>
            <div className="midnight-bg" />
            <ParticleBackground />
            <SparkleCursor />
            
            <Container>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <Container className="d-flex justify-content-center">
                        <Card className="glass-card p-4 p-md-5 shadow-lg" style={{ maxWidth: '650px', width: '100%' }}>
                            <div className="text-center mb-5">
                                <h2 className="fw-bold mb-2" style={{ fontSize: '2.2rem', letterSpacing: '-1px' }}>Account Registration</h2>
                                <p className="text-white-50">Enter your details to join the EMS platform</p>
                            </div>

                            <Form onSubmit={handleSubmit}>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-4">
                                            <Form.Label className="fw-medium">Full Name</Form.Label>
                                            <InputGroup>
                                                <InputGroup.Text className="glass-input"><FaUser className="text-white" /></InputGroup.Text>
                                                <Form.Control 
                                                    className="glass-input"
                                                    type="text" 
                                                    placeholder="e.g. Alexander Pierce"
                                                    value={name} 
                                                    onChange={(e) => setName(e.target.value)} 
                                                    required 
                                                />
                                            </InputGroup>
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-4">
                                            <Form.Label className="fw-medium">Academic Role</Form.Label>
                                            <InputGroup>
                                                <InputGroup.Text className="glass-input"><FaUserTag className="text-white" /></InputGroup.Text>
                                                <Form.Select 
                                                    className="glass-input"
                                                    value={role} 
                                                    onChange={(e) => setRole(e.target.value)}
                                                >
                                                    <option value="Student">Student</option>
                                                    <option value="Faculty">Faculty</option>
                                                </Form.Select>
                                            </InputGroup>
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-medium">Email Address</Form.Label>
                                    <InputGroup>
                                        <InputGroup.Text className="glass-input"><FaEnvelope className="text-white" /></InputGroup.Text>
                                        <Form.Control 
                                            className="glass-input"
                                            type="email" 
                                            placeholder="institutional.email@ems.edu"
                                            value={email} 
                                            onChange={(e) => setEmail(e.target.value)} 
                                            required 
                                        />
                                    </InputGroup>
                                </Form.Group>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-4">
                                            <Form.Label className="fw-medium">Create Password</Form.Label>
                                            <InputGroup>
                                                <InputGroup.Text className="glass-input"><FaLock className="text-white" /></InputGroup.Text>
                                                <Form.Control 
                                                    className="glass-input"
                                                    type={showPassword ? "text" : "password"} 
                                                    placeholder="••••••••"
                                                    value={password} 
                                                    onChange={(e) => setPassword(e.target.value)} 
                                                    required 
                                                />
                                            </InputGroup>
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-5">
                                            <Form.Label className="fw-medium">Confirm Password</Form.Label>
                                            <InputGroup>
                                                <InputGroup.Text className="glass-input"><FaLock className="text-white" /></InputGroup.Text>
                                                <Form.Control 
                                                    className="glass-input"
                                                    type={showPassword ? "text" : "password"} 
                                                    placeholder="••••••••"
                                                    value={confirmPassword} 
                                                    onChange={(e) => setConfirmPassword(e.target.value)} 
                                                    required 
                                                />
                                                <Button 
                                                    variant="outline-secondary" 
                                                    className="glass-input border-start-0" 
                                                    onClick={() => setShowPassword(!showPassword)}
                                                >
                                                    {showPassword ? <FaEyeSlash className="text-white" /> : <FaEye className="text-white" />}
                                                </Button>
                                            </InputGroup>
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Button variant="primary" type="submit" className="btn-primary-premium w-100 mb-4">
                                    Complete Registration
                                </Button>
                            </Form>

                            <div className="text-center mt-3 border-top border-secondary pt-4">
                                <p className="mb-0 text-white-50 small">
                                    Already part of the community? <Link to="/login" className="premium-link fw-bold">Return to Login</Link>
                                </p>
                            </div>
                        </Card>
                    </Container>
                </motion.div>
            </Container>
        </div>
    );
};

export default Register;
