import { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';

export default function Events() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedType, setSelectedType] = useState('All');
    const [registeredIds, setRegisteredIds] = useState([]);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const data = await api.getEvents();
                setEvents(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Failed to fetch events:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    const eventTypes = ['All', ...Array.from(new Set(events.map(e => e.type).filter(Boolean)))];
    const filteredEvents = selectedType === 'All' ? events : events.filter(e => e.type === selectedType);

    const handleRegister = (evtId) => {
        setRegisteredIds(prev => (prev.includes(evtId) ? prev : [...prev, evtId]));
    };

    return (
        <div className="container page-layout animate-fade-in">
            <div className="page-header flex-between" style={{ flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-end' }}>
                <div>
                    <h1 className="page-title">Events Hub</h1>
                    <p className="page-subtitle">Discover and register for upcoming hackathons, workshops, and campus meetups.</p>
                </div>
                {eventTypes.length > 1 && (
                    <div className="filter-pills">
                        {eventTypes.map(type => (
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
                )}
            </div>

            {loading ? (
                <div className="flex-center" style={{ padding: '4rem', flexDirection: 'column', gap: '1rem' }}>
                    <div className="spinner-lg" />
                    <p style={{ color: 'var(--text-muted)' }}>Loading campus events...</p>
                </div>
            ) : filteredEvents.length === 0 ? (
                <div className="card-static" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                    No events available for this category right now.
                </div>
            ) : (
                <div className="grid-3">
                    {filteredEvents.map((evt) => {
                        const isRegistered = registeredIds.includes(evt.id);
                        return (
                            <div key={evt.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                <div>
                                    <div className="flex-between" style={{ marginBottom: '1rem' }}>
                                        <span className="badge">{evt.type}</span>
                                        <span className="badge badge-teal">{evt.status || 'Open'}</span>
                                    </div>
                                    <h3 style={{ fontSize: '1.18rem', marginBottom: '1rem', lineHeight: 1.3 }}>{evt.title}</h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '1.5rem', color: 'var(--text-muted)', fontSize: '0.86rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                                            <Calendar size={15} style={{ color: 'var(--accent-purple)', flexShrink: 0 }} />
                                            <span>{evt.date}</span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                                            <Clock size={15} style={{ color: 'var(--accent-teal-text)', flexShrink: 0 }} />
                                            <span>{evt.time}</span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                                            <MapPin size={15} style={{ color: 'var(--accent-blue)', flexShrink: 0 }} />
                                            <span>{evt.place || evt.location || 'Main Campus'}</span>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    className={`btn ${isRegistered ? 'btn-secondary' : 'btn-primary'}`}
                                    style={{ width: '100%' }}
                                    onClick={() => handleRegister(evt.id)}
                                    disabled={isRegistered}
                                >
                                    {isRegistered ? (
                                        <>
                                            <CheckCircle2 size={16} style={{ color: 'var(--accent-teal-text)' }} />
                                            <span>Registered</span>
                                        </>
                                    ) : (
                                        <span>Register Now</span>
                                    )}
                                </button>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
