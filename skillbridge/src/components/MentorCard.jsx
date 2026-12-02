import { Clock, Building2, MessageSquarePlus } from 'lucide-react';

export default function MentorCard({ mentor, onConnect }) {
    const domainsList = mentor.domains ? mentor.domains.split(',').map(d => d.trim()) : [];

    return (
        <div className="card mentor-card" style={{ display: 'flex', flexDirection: 'column', textAlign: 'center', height: '100%', justifyContent: 'space-between', gap: '1.25rem' }}>
            <div>
                <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(mentor.name)}&background=0b132b&color=00f5c4&size=128`}
                    alt={mentor.name}
                    style={{
                        width: 72,
                        height: 72,
                        borderRadius: '50%',
                        marginBottom: '0.9rem',
                        border: '2px solid rgba(0, 212, 170, 0.35)',
                        boxShadow: '0 6px 18px -4px var(--accent-teal-glow)'
                    }}
                />
                <h3 style={{ fontSize: '1.12rem', marginBottom: '0.25rem' }}>{mentor.name}</h3>
                <p style={{ color: 'var(--accent-purple)', fontSize: '0.82rem', marginBottom: '0.25rem', fontWeight: 600 }}>
                    {mentor.mentor_type}
                </p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Building2 size={13} />
                    <span>{mentor.department}</span>
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', justifyContent: 'center' }}>
                    {domainsList.map((d, index) => (
                        <span key={index} className="badge" style={{ fontSize: '0.7rem' }}>{d}</span>
                    ))}
                </div>
            </div>

            <div style={{ width: '100%', paddingTop: '0.9rem', borderTop: '1px solid var(--border-color)' }}>
                <p style={{ fontSize: '0.78rem', color: 'var(--accent-teal-text)', marginBottom: '0.85rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Clock size={13} />
                    <span>{mentor.availability}</span>
                </p>
                <button
                    className="btn btn-secondary"
                    style={{ width: '100%' }}
                    onClick={() => onConnect(mentor)}
                >
                    <MessageSquarePlus size={16} />
                    <span>Request Mentorship</span>
                </button>
            </div>
        </div>
    );
}
