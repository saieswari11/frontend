import React, { useState } from 'react';
import { Row, Col, Card, Form, Button, InputGroup } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { 
    Upload, Video, FileText, Book, 
    Layers, Hash, Target, Info 
} from 'lucide-react';
import api from '../services/api';
import { toast } from 'react-toastify';

const CSE_SUBJECTS = [
    'Data Structures', 'Java', 'Python', 'DBMS', 'OS', 
    'Computer Networks', 'AI', 'ML', 'Web Development', 'Cyber Security'
];

const MaterialUpload = () => {
    const [title, setTitle] = useState('');
    const [type, setType] = useState('PDF');
    const [category, setCategory] = useState('Notes');
    const [subject, setSubject] = useState(CSE_SUBJECTS[0]);
    const [semester, setSemester] = useState('1');
    const [unit, setUnit] = useState('1');
    const [topic, setTopic] = useState('');
    const [description, setDescription] = useState('');
    const [file, setFile] = useState(null);
    const [videoUrl, setVideoUrl] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        const formData = new FormData();
        formData.append('title', title);
        formData.append('type', type);
        formData.append('category', category);
        formData.append('subject', subject);
        formData.append('semester', semester);
        formData.append('unit', unit);
        formData.append('topic', topic);
        formData.append('description', description);
        
        if (type === 'Video') {
            formData.append('fileUrl', videoUrl);
        } else if (file) {
            formData.append('file', file);
        } else {
            toast.error('Please select a file');
            setLoading(false);
            return;
        }

        try {
            await api.post('/materials', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success('CSE Content published successfully!');
            setTitle('');
            setTopic('');
            setDescription('');
            setFile(null);
            setVideoUrl('');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Upload failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="pb-5"
        >
            <div className="mb-4">
                <h3 className="fw-bold text-white">Advanced Content Publisher</h3>
                <p className="text-white-50">Upload CSE notes, video lectures, and research materials to the platform.</p>
            </div>

            <Row className="g-4">
                <Col lg={8}>
                    <Card className="glass-card border-0 p-4">
                        <Form onSubmit={handleSubmit}>
                            <Row className="g-3 mb-4">
                                <Col md={8}>
                                    <Form.Group>
                                        <Form.Label className="text-white-50 small">Resource Title</Form.Label>
                                        <Form.Control 
                                            className="glass-input" 
                                            placeholder="e.g. Dijkstra's Algorithm Implementation"
                                            value={title}
                                            onChange={(e) => setTitle(e.target.value)}
                                            required 
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={4}>
                                    <Form.Group>
                                        <Form.Label className="text-white-50 small">Subject</Form.Label>
                                        <Form.Select 
                                            className="glass-input"
                                            value={subject}
                                            onChange={(e) => setSubject(e.target.value)}
                                        >
                                            {CSE_SUBJECTS.map(sub => <option key={sub} value={sub}>{sub}</option>)}
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Row className="g-3 mb-4">
                                <Col md={3}>
                                    <Form.Group>
                                        <Form.Label className="text-white-50 small">Category</Form.Label>
                                        <Form.Select 
                                            className="glass-input"
                                            value={category}
                                            onChange={(e) => setCategory(e.target.value)}
                                        >
                                            <option value="Notes">Study Notes</option>
                                            <option value="Library">Digital Library</option>
                                            <option value="PreviousPaper">Previous Paper</option>
                                            <option value="VideoLecture">Video Lecture</option>
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                                <Col md={3}>
                                    <Form.Group>
                                        <Form.Label className="text-white-50 small">Format</Form.Label>
                                        <Form.Select 
                                            className="glass-input"
                                            value={type}
                                            onChange={(e) => setType(e.target.value)}
                                        >
                                            <option value="PDF">PDF Document</option>
                                            <option value="Video">Video / URL</option>
                                            <option value="ZIP">ZIP Archive</option>
                                            <option value="DOC">Word Doc</option>
                                            <option value="PPT">Presentation</option>
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                                <Col md={3}>
                                    <Form.Group>
                                        <Form.Label className="text-white-50 small">Semester</Form.Label>
                                        <Form.Select className="glass-input" value={semester} onChange={(e) => setSemester(e.target.value)}>
                                            {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>Sem {s}</option>)}
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                                <Col md={3}>
                                    <Form.Group>
                                        <Form.Label className="text-white-50 small">Unit</Form.Label>
                                        <Form.Select className="glass-input" value={unit} onChange={(e) => setUnit(e.target.value)}>
                                            {[1,2,3,4,5].map(u => <option key={u} value={u}>Unit {u}</option>)}
                                        </Form.Select>
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Form.Group className="mb-4">
                                <Form.Label className="text-white-50 small">Topic / Tags</Form.Label>
                                <Form.Control 
                                    className="glass-input" 
                                    placeholder="e.g. Graph Theory, Shortest Path"
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                />
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <Form.Label className="text-white-50 small">Description</Form.Label>
                                <Form.Control 
                                    as="textarea"
                                    rows={3}
                                    className="glass-input" 
                                    placeholder="Brief summary of the content..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </Form.Group>

                            <div className="upload-zone p-4 rounded-4 text-center border-dashed mb-4" style={{ background: 'rgba(255,255,255,0.02)', border: '2px dashed rgba(255,255,255,0.1)' }}>
                                {type === 'Video' ? (
                                    <Form.Group>
                                        <Form.Label className="text-white-50 small">Video URL (YouTube/Live/Meeting)</Form.Label>
                                        <Form.Control 
                                            className="glass-input text-center" 
                                            placeholder="https://youtube.com/watch?v=..."
                                            value={videoUrl}
                                            onChange={(e) => setVideoUrl(e.target.value)}
                                        />
                                    </Form.Group>
                                ) : (
                                    <>
                                        <input 
                                            type="file" 
                                            id="fileUpload" 
                                            hidden 
                                            onChange={(e) => setFile(e.target.files[0])}
                                        />
                                        <label htmlFor="fileUpload" className="cursor-pointer">
                                            <Upload size={40} className="text-primary mb-3" />
                                            <div className="fw-bold">{file ? file.name : 'Click to select file'}</div>
                                            <div className="small text-white-50">Max file size: 50MB (PDF, ZIP, DOC, PPT)</div>
                                        </label>
                                    </>
                                )}
                            </div>

                            <Button 
                                type="submit" 
                                className="btn-primary-premium w-100 py-3"
                                disabled={loading}
                            >
                                {loading ? 'Processing...' : 'Publish to Student Portal'}
                            </Button>
                        </Form>
                    </Card>
                </Col>

                <Col lg={4}>
                    <Card className="glass-card border-0 p-4 mb-4">
                        <h5 className="text-white mb-4">Upload Guidelines</h5>
                        <div className="d-grid gap-3 small text-white-50">
                            <div className="d-flex align-items-start">
                                <Info size={16} className="text-info me-2 mt-1" />
                                <span>Ensure all PDF notes are high-resolution and readable.</span>
                            </div>
                            <div className="d-flex align-items-start">
                                <Info size={16} className="text-info me-2 mt-1" />
                                <span>Categorize content accurately for better student filtering.</span>
                            </div>
                            <div className="d-flex align-items-start">
                                <Info size={16} className="text-info me-2 mt-1" />
                                <span>YouTube links should be public or unlisted.</span>
                            </div>
                        </div>
                    </Card>

                    <Card className="glass-card border-0 p-4">
                        <h5 className="text-white mb-4">Preview Status</h5>
                        <div className="text-center p-4 rounded-4" style={{ background: 'rgba(255,255,255,0.05)' }}>
                            {type === 'Video' ? <Video size={48} className="text-primary mb-3" /> : <FileText size={48} className="text-info mb-3" />}
                            <h6 className="text-white">{title || 'Untitled Resource'}</h6>
                            <div className="badge bg-primary bg-opacity-25 text-primary mb-2">{category}</div>
                            <p className="text-white-50 x-small mb-0">{subject} • Sem {semester} • Unit {unit}</p>
                        </div>
                    </Card>
                </Col>
            </Row>
        </motion.div>
    );
};

export default MaterialUpload;
