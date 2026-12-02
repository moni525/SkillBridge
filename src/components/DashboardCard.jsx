import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DashboardCard({ title, link, linkText, children }) {
    return (
        <div className="card-static" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div className="flex-between" style={{ marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid var(--border-color)' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 500 }}>{title}</h3>
                {link && (
                    <Link
                        to={link}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '13px',
                            fontWeight: 500,
                            color: 'var(--accent-text)',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        <span>{linkText || 'View all'}</span>
                        <ArrowRight size={14} strokeWidth={1.5} />
                    </Link>
                )}
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {children}
            </div>
        </div>
    );
}
