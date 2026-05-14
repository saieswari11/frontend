import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Form, InputGroup, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Search, Download, Book, Video, FileText, Filter, Star } from 'lucide-react';
import api from '../services/api';

const CSE_SUBJECTS = ['All Subjects', 'Data Structures', 'Java', 'Python', 'DBMS', 'OS', 'AI', 'ML'];

const LibraryPage = () => {
    const [resources, setResources] = useState([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [subject, setSubject] = useState('All Subjects');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchResources();
    }, [search, category, subject]);

    const fetchResources = async () => {
        setLoading(true);
        try {
            let url = `/materials?category=${category}`;
            if (subject !== 'All Subjects') url += `&subject=${subject}`;
            const { data } = await api.get(url);
            
            // Filter by search term locally
            const filtered = data.filter(r => 
                r.title.toLowerCase().includes(search.toLowerCase()) ||
                r.topic?.toLowerCase().includes(search.toLowerCase())
            );
            setResources(filtered);
        } catch (error) {
            console.error('Library fetch failed');
        } finally {
            setLoading(false);
        }
    };

    const handleDownload = async (id, url) => {
        try {
            await api.put(`/materials/${id}/download`);
            window.open(url, '_blank');
        } catch (error) {
            console.error('Download tracking failed');
        }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="fw-bold text-white">Digital Library Hub</h3>
                    <p className="text-white-50">Access 500+ premium CSE resources, previous papers, and video lectures.</p>
                </div>
                <div className="d-flex gap-2">
                    <button className="btn btn-glass-dark d-flex align-items-center">
                        <Star size={18} className="text-warning me-2" /> My Favorites
                    </button>
                </div>
            </div>

            <Card className="glass-card border-0 p-4 mb-5">
                <Row className="g-3">
                    <Col lg={5}>
                        <InputGroup>
                            <InputGroup.Text className="glass-input border-end-0 bg-transparent text-white-50">
                                <Search size={18} />
                            </InputGroup.Text>
                            <Form.Control 
                                className="glass-input border-start-0 ps-0"
                                placeholder="Search by topic, keyword, or title..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </InputGroup>
                    </Col>
                    <Col lg={3}>
                        <Form.Select 
                            className="glass-input"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option value="">All Categories</option>
                            <option value="Notes">Study Notes</option>
                            <option value="Library">Digital Books</option>
                            <option value="PreviousPaper">Exam Papers</option>
                            <option value="VideoLecture">Video Courses</option>
                        </Form.Select>
                    </Col>
                    <Col lg={3}>
                        <Form.Select 
                            className="glass-input"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                        >
                            {CSE_SUBJECTS.map(sub => <option key={sub} value={sub}>{sub}</option>)}
                        </Form.Select>
                    </Col>
                    <Col lg={1}>
                        <Button variant="outline-light" className="w-100 h-100 border-secondary">
                            <Filter size={18} />
                        </Button>
                    </Col>
                </Row>
            </Card>

            <Row className="g-4">
                {resources.map((item) => (
                    <Col key={item._id} lg={4} md={6}>
                        <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
                            <Card className="glass-card border-0 h-100 overflow-hidden">
                                <div className="p-4 text-center position-relative" style={{ background: 'rgba(255,255,255,0.03)' }}>
                                    {item.type === 'Video' ? <Video size={48} className="text-primary mb-3" /> : <Book size={48} className="text-info mb-3" />}
                                    <Badge bg="primary" className="bg-opacity-10 text-primary position-absolute top-0 end-0 m-3">
                                        {item.category}
                                    </Badge>
                                    <h6 className="fw-bold text-white mb-1 px-3">{item.title}</h6>
                                    <div className="x-small text-white-50">{item.subject} • Sem {item.semester}</div>
                                </div>
                                <Card.Body className="p-4 pt-3">
                                    <p className="text-white-50 x-small mb-4 line-clamp-2">
                                        {item.description || `Comprehensive CSE resource for ${item.subject}. Perfect for exam preparation and deep learning.`}
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="x-small text-white-50 d-flex align-items-center">
                                            <Download size={14} className="me-1" /> {item.downloadCount || 0} Downloads
                                        </div>
                                        <Button 
                                            className="btn-primary-premium btn-sm px-4"
                                            onClick={() => handleDownload(item._id, item.fileUrl)}
                                        >
                                            Access Resource
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </motion.div>
                    </Col>
                ))}
                {resources.length === 0 && !loading && (
                    <Col xs={12} className="text-center p-5">
                        <div className="p-5 glass-card border-0 rounded-5 d-inline-block">
                            <Search size={60} className="text-white-50 mb-3 opacity-25" />
                            <h5 className="text-white-50">No resources found in this shelf</h5>
                            <p className="small text-white-50 mb-0">Try adjusting your filters or search keywords.</p>
                        </div>
                    </Col>
                )}
            </Row>
        </motion.div>
    );
};

export default LibraryPage;
