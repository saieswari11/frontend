import React from 'react';
import { Row, Col, Card, Table } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaCode, FaDatabase, FaLock, FaBook } from 'react-icons/fa';

const SoftwareRequirements = () => {
    const techs = [
        { category: 'Frontend', stack: 'React.js, Bootstrap, Tailwind CSS, Framer Motion', link: 'https://react.dev/' },
        { category: 'Backend', stack: 'Node.js, Express.js', link: 'https://nodejs.org/' },
        { category: 'Database', stack: 'MongoDB (Mongoose ODM)', link: 'https://www.mongodb.com/' },
        { category: 'Auth', stack: 'JWT, bcryptjs, passport (optional)', link: 'https://jwt.io/' },
        { category: 'Research', stack: 'IEEE Xplore, Google Scholar, NDLI', link: 'https://ieeexplore.ieee.org/' },
    ];

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h3 className="fw-bold mb-4">Software Architecture & Sources</h3>
            <Row className="g-4">
                <Col md={12}>
                    <Card className="glass-card border-0 p-4">
                        <Table responsive variant="dark" className="bg-transparent mb-0">
                            <thead>
                                <tr className="border-secondary">
                                    <th>Category</th>
                                    <th>Technology Stack</th>
                                    <th>Official Source</th>
                                </tr>
                            </thead>
                            <tbody>
                                {techs.map((tech, i) => (
                                    <tr key={i} className="border-secondary">
                                        <td className="py-3 fw-bold">{tech.category}</td>
                                        <td className="py-3 text-white-50">{tech.stack}</td>
                                        <td className="py-3">
                                            <a href={tech.link} target="_blank" rel="noreferrer" className="premium-link small">Visit Source</a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </Card>
                </Col>
                
                <Col md={6}>
                    <Card className="glass-card border-0 p-4">
                        <h5 className="mb-3"><FaCode className="me-2" /> Development Tools</h5>
                        <ul className="text-white-50 small">
                            <li>Visual Studio Code (Primary IDE)</li>
                            <li>Postman (API Testing)</li>
                            <li>Git/GitHub (Version Control)</li>
                            <li>NPM (Package Management)</li>
                        </ul>
                    </Card>
                </Col>
                
                <Col md={6}>
                    <Card className="glass-card border-0 p-4">
                        <h5 className="mb-3"><FaDatabase className="me-2" /> Database Specs</h5>
                        <ul className="text-white-50 small">
                            <li>MongoDB Atlas (Cloud Storage)</li>
                            <li>NoSQL Schema Design</li>
                            <li>Compass (GUI Management)</li>
                            <li>Encryption at Rest</li>
                        </ul>
                    </Card>
                </Col>
            </Row>
        </motion.div>
    );
};

export default SoftwareRequirements;
