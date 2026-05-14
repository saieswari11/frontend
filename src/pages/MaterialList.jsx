import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Form, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Search, Download, Video, FileText, Filter, Play } from 'lucide-react';
import api from '../services/api';

const MaterialList = ({ type = 'PDF', title = 'Study Materials' }) => {
    const [materials, setMaterials] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMaterials();
    }, [type]);

    const fetchMaterials = async () => {
        try {
            const { data } = await api.get(`/materials?type=${type}`);
            setMaterials(data);
        } catch (error) {
            console.error('Failed to fetch materials');
        } finally {
            setLoading(false);
        }
    };

    const filtered = materials.filter(m => 
        m.title.toLowerCase().includes(search.toLowerCase()) ||
        m.subject.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-5">
            <div className="mb-4">
                <h3 className="fw-bold text-white">{title}</h3>
                <p className="text-white-50">Access subject-wise {type === 'Video' ? 'video lectures' : 'notes and records'}.</p>
            </div>

            <Card className="glass-card border-0 p-3 mb-5">
                <div className="d-flex gap-3">
                    <div className="position-relative flex-grow-1">
                        <Search className="position-absolute top-50 translate-middle-y ms-3 text-white-50" size={18} />
                        <Form.Control 
                            className="glass-input ps-5" 
                            placeholder="Search by topic or subject..." 
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <Button variant="outline-light" className="border-secondary px-4"><Filter size={18} /></Button>
                </div>
            </Card>

            <Row className="g-4">
                {filtered.map((item) => (
                    <Col key={item._id} lg={4} md={6}>
                        <Card className="glass-card border-0 h-100">
                            <div className="p-4 text-center" style={{ background: 'rgba(255,255,255,0.02)' }}>
                                {type === 'Video' ? <Video size={48} className="text-primary mb-3" /> : <FileText size={48} className="text-info mb-3" />}
                                <h6 className="text-white fw-bold mb-1">{item.title}</h6>
                                <Badge bg="primary" className="bg-opacity-10 text-primary">{item.subject}</Badge>
                            </div>
                            <Card.Body className="p-4 pt-3">
                                <p className="text-white-50 x-small mb-4 line-clamp-2">
                                    {item.description || 'Professional learning resource for CSE students.'}
                                </p>
                                <div className="d-flex justify-content-between align-items-center">
                                    <div className="x-small text-white-50">Unit {item.unit} • Sem {item.semester}</div>
                                    {type === 'Video' ? (
                                        <Button className="btn-primary-premium btn-sm px-4" onClick={() => window.open(item.fileUrl)}>
                                            <Play size={14} className="me-2" /> Watch Now
                                        </Button>
                                    ) : (
                                        <Button className="btn-primary-premium btn-sm px-4" onClick={() => window.open(item.fileUrl)}>
                                            <Download size={14} className="me-2" /> Download
                                        </Button>
                                    )}
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
                {filtered.length === 0 && !loading && (
                    <Col xs={12} className="text-center p-5 text-white-50">No materials found matching your search.</Col>
                )}
            </Row>
        </motion.div>
    );
};

export default MaterialList;
