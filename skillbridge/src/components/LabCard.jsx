import { Clock, MapPin } from 'lucide-react';

export default function LabCard({ name, location, todayHours, isAvailable, onAction, isBooking }) {
    return (
        <div className="card lab-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
            <div>
                <div className="flex-between" style={{ marginBottom: '1rem', alignItems: 'flex-start' }}>
                    <h3 style={{ fontSize: '1.15rem' }}>{name}</h3>
                    <span className={`badge ${isAvailable ? 'badge-teal' : 'badge-danger'}`}>
                        {isAvailable ? 'Available' : 'Booked'}
                    </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '1.5rem', color: 'var(--text-muted)', fontSize: '0.86rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <MapPin size={15} style={{ color: 'var(--accent-purple)', flexShrink: 0 }} />
                        <span>{location}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Clock size={15} style={{ color: 'var(--accent-teal-text)', flexShrink: 0 }} />
                        <span>{todayHours}</span>
                    </div>
                </div>
            </div>
            <button
                className={`btn ${isAvailable ? 'btn-primary' : 'btn-secondary'}`}
                style={{ width: '100%' }}
                disabled={!isAvailable || isBooking}
                onClick={onAction}
            >
                {isBooking ? 'Booking...' : (isAvailable ? 'Book Slot' : 'Currently Booked')}
            </button>
        </div>
    );
}
