import React, { useState, useContext } from 'react';
import { Form, Button, Container, Card, InputGroup } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaEye, FaEyeSlash, FaUser, FaLock } from 'react-icons/fa';
import ParticleBackground from '../components/ParticleBackground';
import SparkleCursor from '../components/SparkleCursor';
import { toast } from 'react-toastify';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Frontend: Login button clicked. Email:', email);
        try {
            const data = await login(email, password);
            toast.success(`Welcome back, ${data.name}!`);
            if (data.role === 'Admin') navigate('/admin');
            else if (data.role === 'Faculty') navigate('/faculty');
            else navigate('/student');
        } catch (error) {
            console.error('Frontend: Login submission error:', error);
            const errMsg = error.response?.data?.message || error.message || 'Login failed';
            toast.error(errMsg);
        }
    };

    return (
        <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
            <div className="midnight-bg" />
            <ParticleBackground />
            <SparkleCursor />
            
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <Container className="d-flex justify-content-center">
                        <Card className="glass-card p-4 p-md-5 shadow-lg" style={{ maxWidth: '450px', width: '100%' }}>
                            <div className="text-center mb-5">
                                <motion.h1 
                                    className="fw-bold mb-2"
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    style={{ fontSize: '2.5rem', letterSpacing: '-1px' }}
                                >
                                    EMS
                                </motion.h1>
                                <p className="text-white-50" style={{ fontSize: '1.1rem' }}>Educational Management System</p>
                            </div>

                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-medium mb-2">Institutional Email</Form.Label>
                                    <InputGroup>
                                        <InputGroup.Text className="glass-input">
                                            <FaUser className="text-white" />
                                        </InputGroup.Text>
                                        <Form.Control 
                                            className="glass-input"
                                            type="email" 
                                            placeholder="yourname@institution.edu"
                                            value={email} 
                                            onChange={(e) => setEmail(e.target.value)} 
                                            required 
                                        />
                                    </InputGroup>
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-medium mb-2">Secure Password</Form.Label>
                                    <InputGroup>
                                        <InputGroup.Text className="glass-input">
                                            <FaLock className="text-white" />
                                        </InputGroup.Text>
                                        <Form.Control 
                                            className="glass-input"
                                            type={showPassword ? "text" : "password"} 
                                            placeholder="••••••••"
                                            value={password} 
                                            onChange={(e) => setPassword(e.target.value)} 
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

                                <Button variant="primary" type="submit" className="btn-primary-premium w-100 mt-2 mb-4">
                                    Sign In to Dashboard
                                </Button>
                            </Form>

                            <div className="text-center">
                                <Link to="/forgot-password" className="premium-link small">
                                    Unable to sign in? Forgot Password
                                </Link>
                                <div className="mt-5 pt-3 border-top border-secondary">
                                    <p className="small text-white-50">
                                        Don't have access? <Link to="/register" className="premium-link fw-bold">Request Registration</Link>
                                    </p>
                                </div>
                            </div>
                        </Card>
                    </Container>
                </motion.div>
            </Container>
        </div>
    );
};

export default Login;
