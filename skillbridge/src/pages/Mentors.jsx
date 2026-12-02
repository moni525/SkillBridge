import { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import MentorCard from '../components/MentorCard';
import { api } from '../services/api';

export default function Mentors() {
    const [mentors, setMentors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedType, setSelectedType] = useState('All');
    const [selectedDomain, setSelectedDomain] = useState('All');
    const [activeMentor, setActiveMentor] = useState(null);
    const [requestMessage, setRequestMessage] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [feedback, setFeedback] = useState({ text: '', type: '' });

    const mentorTypes = ['All', 'Faculty Mentor', 'Research Guide', 'Senior Student Mentor'];
    const domains = [
        'All', 'AI/ML', 'Web Development', 'IoT', 'Cybersecurity',
        'Cloud Computing', 'Data Science', 'Full Stack', 'Competitive Programming'
    ];

    useEffect(() => {
        const fetchMentors = async () => {
            try {
                const data = await api.getMentors();
                setMentors(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Failed to fetch mentors", error);
            } finally {
                setLoading(false);
            }
        };
        fetchMentors();
    }, []);

    const openConnectModal = (mentor) => {
        setActiveMentor(mentor);
        setRequestMessage('');
        setFeedback({ text: '', type: '' });
    };

    const handleSubmitRequest = async (e) => {
        e.preventDefault();
        if (!activeMentor || !requestMessage.trim()) return;

        setSubmitting(true);
        try {
            const data = await api.requestMentorship(activeMentor.id, requestMessage.trim());
            if (data.success) {
                setFeedback({ text: data.message || `Mentorship request sent to ${activeMentor.name}!`, type: 'success' });
                setActiveMentor(null);
                setRequestMessage('');
            } else {
                setFeedback({ text: data.message || 'Failed to submit request.', type: 'error' });
            }
        } catch (error) {
            console.error('Error connecting to mentor', error);
            setFeedback({ text: 'Error: Ensure you are logged in!', type: 'error' });
        } finally {
            setSubmitting(false);
        }
    };

    const filteredMentors = mentors.filter(m => {
        const matchType = selectedType === 'All' || m.mentor_type === selectedType;
        const matchDomain = selectedDomain === 'All' || (m.domains && m.domains.includes(selectedDomain));
        return matchType && matchDomain;
    });

    return (
        <div className="container page-layout animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Mentor Matching</h1>
                <p className="page-subtitle">Connect with faculty guides, researchers, and senior student mentors across domains.</p>
            </div>

            {feedback.text && (
                <div className={`alert-banner ${feedback.type}`}>
                    {feedback.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                    <span>{feedback.text}</span>
                </div>
            )}

            <div className="card-static" style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                <div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.6rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        Mentor Type
                    </p>
                    <div className="filter-pills">
                        {mentorTypes.map(type => (
                            <button
                                key={type}
                                type="button"
                                onClick={() => setSelectedType(type)}
                                className={`filter-pill ${selectedType === type ? 'active-teal' : ''}`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.6rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        Domain Focus
                    </p>
                    <div className="filter-pills">
                        {domains.map(domain => (
                            <button
                                key={domain}
                                type="button"
                                onClick={() => setSelectedDomain(domain)}
                                className={`filter-pill ${selectedDomain === domain ? 'active-purple' : ''}`}
                            >
                                {domain}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex-center" style={{ padding: '4rem', flexDirection: 'column', gap: '1rem' }}>
                    <div className="spinner-lg" />
                    <p style={{ color: 'var(--text-muted)' }}>Loading mentors...</p>
                </div>
            ) : (
                <div className="grid-4">
                    {filteredMentors.length === 0 ? (
                        <div className="card-static" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                            No mentors found matching your selected filters. Try broadening your selection.
                        </div>
                    ) : (
                        filteredMentors.map(m => (
                            <MentorCard key={m.id} mentor={m} onConnect={openConnectModal} />
                        ))
                    )}
                </div>
            )}

            {/* Mentorship Request Modal */}
            {activeMentor && (
                <div className="modal-backdrop" onClick={() => !submitting && setActiveMentor(null)}>
                    <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
                        <div className="flex-between" style={{ marginBottom: '1rem' }}>
                            <div>
                                <h3 style={{ fontSize: '1.15rem' }}>Request Mentorship</h3>
                                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                                    To: {activeMentor.name} ({activeMentor.mentor_type})
                                </p>
                            </div>
                            <button
                                type="button"
                                className="btn-icon"
                                onClick={() => setActiveMentor(null)}
                                disabled={submitting}
                                aria-label="Close modal"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmitRequest}>
                            <div className="input-group">
                                <label className="input-label" htmlFor="mentor-msg">
                                    What would you like guidance on?
                                </label>
                                <textarea
                                    id="mentor-msg"
                                    className="input-field"
                                    rows="4"
                                    placeholder={`Briefly describe your project, goals, or questions for ${activeMentor.name}...`}
                                    value={requestMessage}
                                    onChange={(e) => setRequestMessage(e.target.value)}
                                    required
                                    disabled={submitting}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setActiveMentor(null)}
                                    disabled={submitting}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={submitting || !requestMessage.trim()}
                                >
                                    {submitting ? (
                                        <>
                                            <span className="spinner" />
                                            <span>Sending...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Send size={15} />
                                            <span>Send Request</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
