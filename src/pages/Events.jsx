import { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, Check } from 'lucide-react';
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
            <div className="page-header flex-between" style={{ flexWrap: 'wrap', gap: '16px', alignItems: 'flex-end' }}>
                <div>
                    <h1 className="page-title">Events</h1>
                    <p className="page-subtitle">Upcoming hackathons, technical workshops, and campus sessions</p>
                </div>
                {eventTypes.length > 1 && (
                    <div className="filter-pills">
                        {eventTypes.map(type => (
                            <button
                                key={type}
                                type="button"
                                onClick={() => setSelectedType(type)}
                                className={`filter-pill ${selectedType === type ? 'active' : ''}`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {loading ? (
                <div className="flex-center" style={{ padding: '64px', flexDirection: 'column', gap: '12px' }}>
                    <div className="spinner-lg" />
                    <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Loading events</p>
                </div>
            ) : filteredEvents.length === 0 ? (
                <div className="card-static" style={{ textAlign: 'center', padding: '48px', color: 'var(--text-muted)' }}>
                    No events in this category
                </div>
            ) : (
                <div className="grid-3">
                    {filteredEvents.map((evt) => {
                        const isRegistered = registeredIds.includes(evt.id);
                        return (
                            <div key={evt.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                <div>
                                    <div className="flex-between" style={{ marginBottom: '12px' }}>
                                        <span className="tag">{evt.type}</span>
                                        <span className="status-inline">
                                            <span className="status-dot status-dot--ok" />
                                            <span>{evt.status || 'Open'}</span>
                                        </span>
                                    </div>
                                    <h3 style={{ fontSize: '16px', fontWeight: 500, marginBottom: '12px', lineHeight: 1.35 }}>{evt.title}</h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px', color: 'var(--text-muted)', fontSize: '13px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Calendar size={16} strokeWidth={1.5} style={{ flexShrink: 0 }} />
                                            <span className="mono" style={{ fontSize: '12px' }}>{evt.date}</span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Clock size={16} strokeWidth={1.5} style={{ flexShrink: 0 }} />
                                            <span className="mono" style={{ fontSize: '12px' }}>{evt.time}</span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <MapPin size={16} strokeWidth={1.5} style={{ flexShrink: 0 }} />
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
                                            <Check size={16} strokeWidth={1.5} />
                                            <span>Registered</span>
                                        </>
                                    ) : (
                                        <span>Register</span>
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
