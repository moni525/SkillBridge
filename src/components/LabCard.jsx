import { Clock, MapPin } from 'lucide-react';

export default function LabCard({ name, location, todayHours, isAvailable, onAction, isBooking }) {
    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
            <div>
                <div className="flex-between" style={{ marginBottom: '16px', alignItems: 'flex-start' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: 500 }}>{name}</h3>
                    <span className="status-inline">
                        <span className={`status-dot ${isAvailable ? 'status-dot--ok' : 'status-dot--bad'}`} />
                        <span>{isAvailable ? 'Open' : 'Booked'}</span>
                    </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px', color: 'var(--text-muted)', fontSize: '13px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <MapPin size={16} strokeWidth={1.5} style={{ flexShrink: 0 }} />
                        <span>{location}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Clock size={16} strokeWidth={1.5} style={{ flexShrink: 0 }} />
                        <span className="mono" style={{ fontSize: '12px' }}>{todayHours}</span>
                    </div>
                </div>
            </div>
            <button
                type="button"
                className={`btn ${isAvailable ? 'btn-primary' : 'btn-secondary'}`}
                style={{ width: '100%' }}
                disabled={!isAvailable || isBooking}
                onClick={onAction}
            >
                {isBooking ? 'Booking' : (isAvailable ? 'Book slot' : 'Unavailable')}
            </button>
        </div>
    );
}
