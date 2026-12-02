import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DashboardCard({ title, icon: Icon, link, linkText, children }) {
    return (
        <div className="card dashboard-card glass" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div className="flex-between" style={{ marginBottom: '1.25rem', paddingBottom: '0.85rem', borderBottom: '1px solid var(--border-color)' }}>
                <h3 style={{ fontSize: '1.08rem', display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                    {Icon && <Icon size={18} style={{ color: 'var(--accent-teal-text)' }} />}
                    <span>{title}</span>
                </h3>
                {link && (
                    <Link
                        to={link}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            fontSize: '0.82rem',
                            fontWeight: 600,
                            color: 'var(--accent-teal-text)',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        {linkText || 'View All'} <ArrowRight size={14} />
                    </Link>
                )}
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {children}
            </div>
        </div>
    );
}
