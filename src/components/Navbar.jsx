import React, { useContext } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, User as UserIcon, Zap } from 'lucide-react';

const NavigationBar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <Navbar expand="lg" className="premium-navbar py-3 sticky-top" style={{ 
            background: 'rgba(15, 23, 42, 0.8)', 
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(255,255,255,0.05)',
            zIndex: 1100
        }}>
            <Container>
                <Navbar.Brand as={Link} to="/" className="fw-bold fs-4 text-white d-flex align-items-center">
                    <div className="p-2 bg-primary bg-opacity-25 rounded-3 me-2">
                        <Zap size={24} className="text-primary" />
                    </div>
                    <span className="brand-text">Antigravity<span className="text-primary">CSE</span></span>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0 shadow-none" />
                <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
                    <Nav className="align-items-center">
                        {user ? (
                            <>
                                <div className="d-flex align-items-center me-3 px-3 py-2 rounded-pill bg-white bg-opacity-5 border border-white border-opacity-10">
                                    <div className="p-1 bg-primary rounded-circle me-2">
                                        <UserIcon size={14} className="text-white" />
                                    </div>
                                    <span className="text-white small fw-bold">{user.name}</span>
                                    <Badge bg="primary" className="ms-2 bg-opacity-25 text-primary x-small px-2 py-1">{user.role}</Badge>
                                </div>
                                <Button 
                                    variant="link" 
                                    onClick={handleLogout} 
                                    className="text-white-50 p-2 hover-text-danger transition-all"
                                    title="Sign Out"
                                >
                                    <LogOut size={20} />
                                </Button>
                            </>
                        ) : (
                            <>
                                <Nav.Link as={Link} to="/login" className="text-white-50 px-3 hover-text-white">Login</Nav.Link>
                                <Nav.Link as={Link} to="/register" className="btn-primary-premium ms-lg-2 px-4 py-2">Join Platform</Nav.Link>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

const Badge = ({ children, bg, className, style }) => (
    <span className={`badge ${bg ? `bg-${bg}` : ''} ${className}`} style={style}>{children}</span>
);

export default NavigationBar;
