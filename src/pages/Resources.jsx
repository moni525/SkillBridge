import { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import LabCard from '../components/LabCard';
import { api } from '../services/api';

export default function Resources() {
    const [labs, setLabs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterCategory, setFilterCategory] = useState('All');
    const [bookingId, setBookingId] = useState(null);
    const [feedback, setFeedback] = useState({ text: '', type: '' });

    const fetchResources = async () => {
        try {
            const data = await api.getResources();
            setLabs(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Error fetching resources:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResources();
    }, []);

    const handleBook = async (resourceId) => {
        setBookingId(resourceId);
        setFeedback({ text: '', type: '' });
        try {
            const data = await api.bookResource(resourceId);
            if (data.success) {
                setFeedback({ text: data.message || 'Resource booked', type: 'success' });
                await fetchResources();
            } else {
                setFeedback({ text: data.message || 'Failed to book resource', type: 'error' });
            }
        } catch (error) {
            console.error('Error booking resource', error);
            setFeedback({ text: 'Sign in required to book resources', type: 'error' });
        } finally {
            setBookingId(null);
        }
    };

    const categories = ['All', 'Labs', 'Halls', 'Equipment'];

    const filteredLabs = labs.filter((lab) => {
        if (filterCategory === 'All') return true;
        const nameLower = (lab.name || '').toLowerCase();
        if (filterCategory === 'Labs') return nameLower.includes('lab');
        if (filterCategory === 'Halls') return nameLower.includes('hall') || nameLower.includes('auditorium') || nameLower.includes('room');
        if (filterCategory === 'Equipment') return !nameLower.includes('lab') && !nameLower.includes('hall') && !nameLower.includes('auditorium');
        return true;
    });

    return (
        <div className="container page-layout animate-fade-in">
            <div className="page-header flex-between" style={{ flexWrap: 'wrap', gap: '16px', alignItems: 'flex-end' }}>
                <div>
                    <h1 className="page-title">Resources</h1>
                    <p className="page-subtitle">Availability and slot booking for campus labs, halls, and equipment</p>
                </div>
                <div className="filter-pills">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setFilterCategory(cat)}
                            className={`filter-pill ${filterCategory === cat ? 'active' : ''}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {feedback.text && (
                <div className={`alert-banner ${feedback.type}`}>
                    {feedback.type === 'success' ? <CheckCircle2 size={16} strokeWidth={1.5} /> : <AlertCircle size={16} strokeWidth={1.5} />}
                    <span>{feedback.text}</span>
                </div>
            )}

            {loading ? (
                <div className="flex-center" style={{ padding: '64px', flexDirection: 'column', gap: '12px' }}>
                    <div className="spinner-lg" />
                    <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Loading resources</p>
                </div>
            ) : filteredLabs.length === 0 ? (
                <div className="card-static" style={{ textAlign: 'center', padding: '48px', color: 'var(--text-muted)' }}>
                    No resources in this category
                </div>
            ) : (
                <div className="grid-3">
                    {filteredLabs.map(lab => (
                        <LabCard
                            key={lab.id}
                            {...lab}
                            todayHours={lab.today_hours}
                            isAvailable={lab.status !== 'Booked'}
                            isBooking={bookingId === lab.id}
                            onAction={() => { if (lab.status !== 'Booked') handleBook(lab.id); }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
