import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Form, Button, Table } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FileText, Download, Search, Filter, Trash2 } from 'lucide-react';
import api from '../services/api';
import { toast } from 'react-toastify';

const PreviousPapers = () => {
    const [papers, setPapers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchPapers();
    }, []);

    const fetchPapers = async () => {
        try {
            const { data } = await api.get('/materials?category=PreviousPaper');
            setPapers(data);
        } catch (error) {
            console.error('Failed to fetch papers');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this paper?')) return;
        try {
            await api.delete(`/materials/${id}`);
            toast.success('Paper removed');
            fetchPapers();
        } catch (error) {
            toast.error('Failed to delete');
        }
    };

    const filteredPapers = papers.filter(p => 
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.subject.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="fw-bold text-white">Previous Question Papers</h3>
                    <p className="text-white-50">Manage University and Internal assessment papers archive.</p>
                </div>
                <Button className="btn-primary-premium" onClick={() => window.location.href='/faculty/upload-notes'}>Upload New Paper</Button>
            </div>

            <Card className="glass-card border-0 p-4 mb-4">
                <Row className="g-3">
                    <Col md={8}>
                        <div className="position-relative">
                            <Search className="position-absolute top-50 translate-middle-y ms-3 text-white-50" size={18} />
                            <Form.Control 
                                className="glass-input ps-5" 
                                placeholder="Search by subject or paper title..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className="d-flex gap-2">
                            <Form.Select className="glass-input">
                                <option>All Semesters</option>
                                <option>Semester 6</option>
                                <option>Semester 4</option>
                            </Form.Select>
                            <Button variant="outline-secondary" className="px-3"><Filter size={18} /></Button>
                        </div>
                    </Col>
                </Row>
            </Card>

            <Card className="glass-card border-0 p-0 overflow-hidden">
                <Table responsive className="text-white mb-0 premium-table">
                    <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                            <th className="ps-4 border-0 py-3">Subject</th>
                            <th className="border-0 py-3">Paper Title</th>
                            <th className="border-0 py-3">Semester</th>
                            <th className="border-0 py-3">Date Added</th>
                            <th className="text-center border-0 py-3 pe-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredPapers.map((paper) => (
                            <tr key={paper._id} className="border-bottom border-white border-opacity-10 align-middle">
                                <td className="ps-4 py-3">
                                    <div className="d-flex align-items-center">
                                        <div className="p-2 rounded-3 bg-danger bg-opacity-10 text-danger me-3">
                                            <FileText size={18} />
                                        </div>
                                        <span className="fw-bold">{paper.subject}</span>
                                    </div>
                                </td>
                                <td className="py-3 text-white-50">{paper.title}</td>
                                <td className="py-3">Sem {paper.semester}</td>
                                <td className="py-3 x-small">{new Date(paper.createdAt).toLocaleDateString()}</td>
                                <td className="text-center py-3 pe-4">
                                    <div className="d-flex justify-content-center gap-2">
                                        <Button variant="link" className="text-info p-0" onClick={() => window.open(paper.fileUrl)}>
                                            <Download size={18} />
                                        </Button>
                                        <Button variant="link" className="text-danger p-0" onClick={() => handleDelete(paper._id)}>
                                            <Trash2 size={18} />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
                {filteredPapers.length === 0 && !loading && (
                    <div className="text-center p-5 text-white-50">No papers found matching your criteria.</div>
                )}
            </Card>
        </motion.div>
    );
};

export default PreviousPapers;
