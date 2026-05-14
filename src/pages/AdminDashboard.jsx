import React from 'react';
import { Container, Card } from 'react-bootstrap';

const AdminDashboard = () => {
    return (
        <Container className="mt-4">
            <h2>Admin Dashboard</h2>
            <Card className="mt-4 p-4 shadow-sm text-center">
                <h4>Welcome to the Admin Portal</h4>
                <p className="text-muted">You have full access to manage the Educational Management System.</p>
                {/* Admin specific features can be added here later */}
            </Card>
        </Container>
    );
};

export default AdminDashboard;
