import { Clock, Building2 } from 'lucide-react';

function getInitials(name) {
    if (!name) return 'M';
    const parts = name.trim().split(/\s+/);
    return parts.slice(0, 2).map((p) => p[0].toUpperCase()).join('');
}

export default function MentorCard({ mentor, onConnect }) {
    const domainsList = mentor.domains ? mentor.domains.split(',').map(d => d.trim()) : [];

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between', gap: '16px' }}>
            <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <div
                        className="mono"
                        style={{
                            width: 40,
                            height: 40,
                            borderRadius: '8px',
                            background: 'var(--bg-raised)',
                            border: '1px solid var(--border-strong)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '13px',
                            fontWeight: 500,
                            color: 'var(--text-color)',
                            flexShrink: 0
                        }}
                    >
                        {getInitials(mentor.name)}
                    </div>
                    <div style={{ minWidth: 0 }}>
                        <h3 style={{ fontSize: '15px', fontWeight: 500, marginBottom: '2px' }}>{mentor.name}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{mentor.mentor_type}</p>
                    </div>
                </div>

                <p style={{ color: 'var(--text-muted)', fontSize: '12px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Building2 size={16} strokeWidth={1.5} style={{ flexShrink: 0 }} />
                    <span>{mentor.department}</span>
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {domainsList.map((d, index) => (
                        <span key={index} className="tag">{d}</span>
                    ))}
                </div>
            </div>

            <div style={{ width: '100%', paddingTop: '12px', borderTop: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <p className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Clock size={16} strokeWidth={1.5} style={{ flexShrink: 0 }} />
                    <span>{mentor.availability}</span>
                </p>
                <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ width: '100%' }}
                    onClick={() => onConnect(mentor)}
                >
                    Request mentorship
                </button>
            </div>
        </div>
    );
}
