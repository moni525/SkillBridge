import { useState, useEffect } from 'react';
import DashboardCard from '../components/DashboardCard';
import { Calendar, FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

function getInitials(name) {
    if (!name) return 'M';
    const parts = name.trim().split(/\s+/);
    return parts.slice(0, 2).map((p) => p[0].toUpperCase()).join('');
}

export default function Dashboard() {
    const [data, setData] = useState({
        upcoming_events: [],
        active_projects: [],
        my_bookings: [],
        recommended_mentors: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardInfo = async () => {
            try {
                const response = await api.getDashboardData();
                setData({
                    upcoming_events: response.upcoming_events || [],
                    active_projects: response.active_projects || [],
                    my_bookings: response.my_bookings || [],
                    recommended_mentors: response.recommended_mentors || []
                });
            } catch (error) {
                console.error("Dashboard fetch error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardInfo();
    }, []);

    if (loading) {
        return (
            <div className="container page-layout flex-center" style={{ flexDirection: 'column', gap: '12px', minHeight: '70vh' }}>
                <div className="spinner-lg" />
                <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Loading workspace</p>
            </div>
        );
    }

    const studentName = localStorage.getItem('student_name') || 'Student';
    const userRole = localStorage.getItem('role') || 'student';

    const stats = [
        { label: 'Upcoming events', value: data.upcoming_events.length, meta: 'Campus schedule' },
        { label: 'Active projects', value: data.active_projects.length, meta: 'In progress' },
        { label: 'Mentor matches', value: data.recommended_mentors.length, meta: 'Available guides' },
        { label: 'Lab bookings', value: data.my_bookings.length, meta: 'Confirmed slots' }
    ];

    return (
        <div className="container page-layout animate-fade-in">
            <div className="page-header flex-between" style={{ flexWrap: 'wrap', gap: '16px', alignItems: 'flex-end' }}>
                <div>
                    <h1 className="page-title">Overview</h1>
                    <p className="page-subtitle">
                        {studentName} · {userRole.charAt(0).toUpperCase() + userRole.slice(1)} workspace
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <Link to="/planner" className="btn btn-secondary">
                        New project plan
                    </Link>
                    <Link to="/skill-path" className="btn btn-primary">
                        Skill path
                    </Link>
                </div>
            </div>

            {/* Stat Strip — Numbers Only */}
            <div className="grid-4" style={{ marginBottom: '24px' }}>
                {stats.map((stat) => (
                    <div key={stat.label} className="card-static" style={{ padding: '16px 20px' }}>
                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>{stat.label}</p>
                        <p className="tabular" style={{ fontSize: '28px', fontWeight: 500, lineHeight: 1, marginBottom: '8px' }}>{stat.value}</p>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{stat.meta}</p>
                    </div>
                ))}
            </div>

            <div className="grid-dashboard" style={{ marginBottom: '20px' }}>
                <DashboardCard title="Active projects" link="/planner" linkText="Planner">
                    {data.active_projects.length === 0 && (
                        <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>No active projects yet</p>
                    )}
                    {data.active_projects.map(proj => (
                        <div key={proj.id} style={{ padding: '12px', backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                            <div className="flex-between" style={{ marginBottom: '8px' }}>
                                <h4 style={{ fontSize: '14px', fontWeight: 500 }}>{proj.title}</h4>
                                <span className="tag">{proj.domain}</span>
                            </div>
                            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px', lineHeight: 1.5 }}>{proj.description}</p>
                            <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--bg-raised)', borderRadius: '999px', overflow: 'hidden' }}>
                                <div style={{ width: `${proj.progress || 15}%`, height: '100%', backgroundColor: 'var(--accent)', borderRadius: '999px' }} />
                            </div>
                        </div>
                    ))}
                </DashboardCard>

                <DashboardCard title="Upcoming events" link="/events" linkText="All events">
                    {data.upcoming_events.length === 0 && (
                        <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>No upcoming events</p>
                    )}
                    {data.upcoming_events.map(evt => (
                        <div key={evt.id} style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '12px', background: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                            <Calendar size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                            <div style={{ minWidth: 0, flex: 1 }}>
                                <h4 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '2px' }}>{evt.title}</h4>
                                <p className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                                    {evt.date}, {evt.time} · {evt.place || evt.location}
                                </p>
                            </div>
                        </div>
                    ))}
                </DashboardCard>
            </div>

            <div className="grid-dashboard">
                <DashboardCard title="Recommended mentors" link="/mentors" linkText="All mentors">
                    {data.recommended_mentors.length === 0 && (
                        <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>No mentors listed</p>
                    )}
                    {data.recommended_mentors.map(mentor => (
                        <div key={mentor.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '12px', background: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                                <div
                                    className="mono"
                                    style={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: '8px',
                                        background: 'var(--bg-raised)',
                                        border: '1px solid var(--border-strong)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '12px',
                                        fontWeight: 500,
                                        color: 'var(--text-color)',
                                        flexShrink: 0
                                    }}
                                >
                                    {getInitials(mentor.name)}
                                </div>
                                <div style={{ minWidth: 0 }}>
                                    <h4 style={{ fontSize: '14px', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{mentor.name}</h4>
                                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {mentor.mentor_type} · {mentor.domains}
                                    </p>
                                </div>
                            </div>
                            <Link to="/mentors" className="btn btn-secondary" style={{ height: '32px', padding: '0 12px', fontSize: '13px', flexShrink: 0 }}>
                                Connect
                            </Link>
                        </div>
                    ))}
                </DashboardCard>

                <DashboardCard title="Lab bookings" link="/resources" linkText="Resources">
                    {data.my_bookings.length === 0 && (
                        <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>No bookings today</p>
                    )}
                    {data.my_bookings.map((booking, idx) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '12px', background: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                                <FlaskConical size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                                <div style={{ minWidth: 0 }}>
                                    <h4 style={{ fontSize: '14px', fontWeight: 500 }}>{booking.item_name}</h4>
                                    <p className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{booking.time}</p>
                                </div>
                            </div>
                            <span className="status-inline">
                                <span className="status-dot status-dot--ok" />
                                <span>Confirmed</span>
                            </span>
                        </div>
                    ))}
                </DashboardCard>
            </div>
        </div>
    );
}
