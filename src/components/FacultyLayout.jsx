import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import FacultySidebar from './FacultySidebar';
import { Navbar, Container, Button } from 'react-bootstrap';
import { FaBars, FaUserTie } from 'react-icons/fa';

const FacultyLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="faculty-layout">
            <FacultySidebar isOpen={sidebarOpen} />
            
            <div className="main-content" style={{
                marginLeft: sidebarOpen ? '260px' : '0',
                transition: '0.3s',
                minHeight: '100vh',
                position: 'relative'
            }}>
                <Navbar className="glass-navbar mb-4 px-4 py-3" style={{
                    background: 'rgba(15, 23, 42, 0.8)',
                    backdropFilter: 'blur(10px)',
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                    position: 'sticky',
                    top: 0,
                    zIndex: 900
                }}>
                    <Button 
                        variant="link" 
                        className="text-white p-0 me-3" 
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        <FaBars size={24} />
                    </Button>
                    <Navbar.Brand className="text-white fw-bold">Faculty Portal</Navbar.Brand>
                    
                    <div className="ms-auto d-flex align-items-center">
                        <span className="text-white me-2">Dr. Alexander (Faculty)</span>
                        <FaUserTie size={32} className="text-white-50" />
                    </div>
                </Navbar>

                <Container fluid className="px-4 pb-5">
                    <Outlet />
                </Container>
            </div>
        </div>
    );
};

export default FacultyLayout;
