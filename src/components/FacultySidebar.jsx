import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { 
    FaThLarge, FaBook, FaPlusCircle, FaVideo, FaClipboardCheck, 
    FaQuestionCircle, FaUserFriends, FaUsers, FaCommentAlt, 
    FaBell, FaCog, FaInfoCircle, FaFileAlt 
} from 'react-icons/fa';

const FacultySidebar = ({ isOpen }) => {
    const location = useLocation();

    const menuItems = [
        { path: '/faculty', icon: <FaThLarge />, label: 'Dashboard' },
        { path: '/faculty/upload-notes', icon: <FaPlusCircle />, label: 'Upload Notes' },
        { path: '/faculty/upload-videos', icon: <FaVideo />, label: 'Video Classes' },
        { path: '/faculty/assignments', icon: <FaPlusCircle />, label: 'Assignments' },
        { path: '/faculty/quizzes', icon: <FaQuestionCircle />, label: 'Quiz System' },
        { path: '/faculty/mock-tests', icon: <FaClipboardCheck />, label: 'Mock Tests' },
        { path: '/faculty/library', icon: <FaBook />, label: 'Digital Library' },
        { path: '/faculty/attendance', icon: <FaUsers />, label: 'Attendance' },
        { path: '/faculty/previous-papers', icon: <FaFileAlt />, label: 'Previous Papers' },
        { path: '/faculty/software-requirements', icon: <FaInfoCircle />, label: 'Software Specs' },
    ];

    return (
        <div className={`sidebar ${isOpen ? 'open' : ''}`} style={{
            width: isOpen ? '260px' : '0',
            height: '100vh',
            position: 'fixed',
            left: 0,
            top: 0,
            background: 'rgba(15, 23, 42, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRight: '1px solid rgba(255,255,255,0.1)',
            transition: '0.3s',
            zIndex: 1000,
            overflowX: 'hidden',
            paddingTop: '80px'
        }}>
            <Nav className="flex-column px-3">
                {menuItems.map((item) => (
                    <Nav.Link 
                        as={Link} 
                        to={item.path} 
                        key={item.path}
                        className={`d-flex align-items-center mb-2 premium-link ${location.pathname === item.path ? 'active-link' : ''}`}
                        style={{
                            padding: '12px 15px',
                            borderRadius: '12px',
                            fontSize: '0.95rem',
                            color: location.pathname === item.path ? '#3b82f6' : 'rgba(255,255,255,0.7)',
                            background: location.pathname === item.path ? 'rgba(59, 130, 246, 0.1)' : 'transparent'
                        }}
                    >
                        <span className="me-3" style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                        {item.label}
                    </Nav.Link>
                ))}
                
                <hr className="my-4" style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
                
                <Nav.Link as={Link} to="/faculty/settings" className="d-flex align-items-center mb-2 premium-link" style={{ padding: '12px 15px', color: 'rgba(255,255,255,0.7)' }}>
                    <span className="me-3" style={{ fontSize: '1.2rem' }}><FaCog /></span>
                    Settings
                </Nav.Link>
            </Nav>
        </div>
    );
};

export default FacultySidebar;
