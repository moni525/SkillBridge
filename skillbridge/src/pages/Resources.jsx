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
                setFeedback({ text: data.message || 'Resource booked successfully!', type: 'success' });
                await fetchResources();
            } else {
                setFeedback({ text: data.message || 'Failed to book resource.', type: 'error' });
            }
        } catch (error) {
            console.error('Error booking resource', error);
            setFeedback({ text: 'Please ensure you are logged in.', type: 'error' });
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
            <div className="page-header flex-between" style={{ flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-end' }}>
                <div>
                    <h1 className="page-title">Resource Booking</h1>
                    <p className="page-subtitle">Check real-time availability and reserve campus labs, halls, and equipment.</p>
                </div>
                <div className="filter-pills">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setFilterCategory(cat)}
                            className={`filter-pill ${filterCategory === cat ? 'active-teal' : ''}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {feedback.text && (
                <div className={`alert-banner ${feedback.type}`}>
                    {feedback.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                    <span>{feedback.text}</span>
                </div>
            )}

            {loading ? (
                <div className="flex-center" style={{ padding: '4rem', flexDirection: 'column', gap: '1rem' }}>
                    <div className="spinner-lg" />
                    <p style={{ color: 'var(--text-muted)' }}>Checking resource availability...</p>
                </div>
            ) : filteredLabs.length === 0 ? (
                <div className="card-static" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                    No resources found in this category.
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
