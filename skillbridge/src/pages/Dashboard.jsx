import { useState, useEffect } from 'react';
import DashboardCard from '../components/DashboardCard';
import { Calendar, Users, FolderKanban, FlaskConical, Compass, Sparkles, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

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
            <div className="container page-layout flex-center" style={{ flexDirection: 'column', gap: '1rem', minHeight: '70vh' }}>
                <div className="spinner-lg" />
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Loading your campus workspace...</p>
            </div>
        );
    }

    const studentName = localStorage.getItem('student_name') || 'Student';
    const userRole = localStorage.getItem('role') || 'student';

    const stats = [
        { label: 'Upcoming Events', value: data.upcoming_events.length, icon: Calendar, link: '/events', accent: 'var(--accent-purple)' },
        { label: 'Active Projects', value: data.active_projects.length, icon: FolderKanban, link: '/planner', accent: 'var(--accent-teal-text)' },
        { label: 'Mentor Matches', value: data.recommended_mentors.length, icon: Users, link: '/mentors', accent: 'var(--accent-blue)' },
        { label: 'Resource Bookings', value: data.my_bookings.length, icon: FlaskConical, link: '/resources', accent: 'var(--accent-teal-text)' }
    ];

    return (
        <div className="container page-layout animate-fade-in">
            <div className="page-header flex-between" style={{ flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-end' }}>
                <div>
                    <div className="badge badge-teal" style={{ marginBottom: '0.65rem' }}>
                        <Sparkles size={12} />
                        <span>{userRole} Workspace</span>
                    </div>
                    <h1 className="page-title">Welcome back, {studentName}</h1>
                    <p className="page-subtitle">Here is your live overview across events, projects, mentors, and lab bookings.</p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <Link to="/skill-path" className="btn btn-primary">
                        <Compass size={16} />
                        <span>AI Skill Path</span>
                    </Link>
                    <Link to="/planner" className="btn btn-secondary">
                        <FolderKanban size={16} />
                        <span>Plan Project</span>
                    </Link>
                </div>
            </div>

            {/* Summary KPI Row */}
            <div className="grid-4" style={{ marginBottom: '2rem' }}>
                {stats.map((stat) => {
                    const StatIcon = stat.icon;
                    return (
                        <Link key={stat.label} to={stat.link} className="card" style={{ padding: '1.2rem 1.35rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '0.3rem' }}>{stat.label}</p>
                                <p style={{ fontSize: '1.65rem', fontWeight: 800, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{stat.value}</p>
                            </div>
                            <div style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--surface-subtle)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.accent }}>
                                <StatIcon size={20} />
                            </div>
                        </Link>
                    );
                })}
            </div>

            <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
                <DashboardCard title="Upcoming Events" icon={Calendar} link="/events" linkText="See All Events">
                    {data.upcoming_events.length === 0 && (
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No upcoming events.</p>
                    )}
                    {data.upcoming_events.map(evt => (
                        <div key={evt.id} style={{ display: 'flex', gap: '0.95rem', alignItems: 'center', padding: '0.85rem', background: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '13px' }}>
                            <div style={{ padding: '0.68rem', backgroundColor: 'rgba(139, 92, 246, 0.12)', borderRadius: '11px', color: 'var(--accent-purple)', border: '1px solid rgba(139, 92, 246, 0.22)', flexShrink: 0 }}>
                                <Calendar size={19} />
                            </div>
                            <div style={{ minWidth: 0, flex: 1 }}>
                                <h4 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.2rem' }}>{evt.title}</h4>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                    {evt.date}, {evt.time} • {evt.place || evt.location}
                                </p>
                            </div>
                        </div>
                    ))}
                </DashboardCard>

                <DashboardCard title="Active Projects" icon={FolderKanban} link="/planner" linkText="Project Planner">
                    {data.active_projects.length === 0 && (
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No active projects yet. Launch the Project Architect to start one!</p>
                    )}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                        {data.active_projects.map(proj => (
                            <div key={proj.id} style={{ padding: '1rem', backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '13px' }}>
                                <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                                    <h4 style={{ fontSize: '0.96rem', fontWeight: 600 }}>{proj.title}</h4>
                                    <span className="badge">{proj.domain.toUpperCase()}</span>
                                </div>
                                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '0.85rem', lineHeight: 1.5 }}>{proj.description}</p>
                                <div style={{ width: '100%', height: '7px', backgroundColor: 'var(--border-color)', borderRadius: '999px', overflow: 'hidden' }}>
                                    <div style={{ width: `${proj.progress || 15}%`, height: '100%', background: 'linear-gradient(90deg, var(--accent-teal-bright), var(--accent-blue))', borderRadius: '999px', transition: 'width 0.8s ease' }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </DashboardCard>
            </div>

            <div className="grid-2">
                <DashboardCard title="Recommended Mentors" icon={Users} link="/mentors" linkText="Find Mentors">
                    {data.recommended_mentors.length === 0 && (
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No mentors found.</p>
                    )}
                    {data.recommended_mentors.map(mentor => (
                        <div key={mentor.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', padding: '0.75rem', background: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '13px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0 }}>
                                <img
                                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(mentor.name)}&background=0b132b&color=00f5c4`}
                                    alt={mentor.name}
                                    style={{ width: 42, height: 42, borderRadius: '11px', border: '1px solid var(--border-color)', flexShrink: 0 }}
                                />
                                <div style={{ minWidth: 0 }}>
                                    <h4 style={{ fontSize: '0.92rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{mentor.name}</h4>
                                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {mentor.mentor_type} • {mentor.domains}
                                    </p>
                                </div>
                            </div>
                            <Link to="/mentors" className="btn btn-secondary" style={{ padding: '0.42rem 0.85rem', fontSize: '0.78rem', borderRadius: '9px', flexShrink: 0 }}>
                                <span>Connect</span>
                                <ArrowUpRight size={13} />
                            </Link>
                        </div>
                    ))}
                </DashboardCard>

                <DashboardCard title="My Bookings" icon={FlaskConical} link="/resources" linkText="Book Resources">
                    {data.my_bookings.length === 0 && (
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No bookings today.</p>
                    )}
                    {data.my_bookings.map((booking, idx) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', padding: '0.75rem', background: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '13px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0 }}>
                                <div style={{ padding: '0.58rem', backgroundColor: 'rgba(0, 212, 170, 0.12)', borderRadius: '10px', color: 'var(--accent-teal-text)', border: '1px solid rgba(0, 212, 170, 0.24)', flexShrink: 0 }}>
                                    <FlaskConical size={18} />
                                </div>
                                <div style={{ minWidth: 0 }}>
                                    <h4 style={{ fontSize: '0.92rem', fontWeight: 600 }}>{booking.item_name}</h4>
                                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{booking.time}</p>
                                </div>
                            </div>
                            <span className="badge badge-teal">Confirmed</span>
                        </div>
                    ))}
                </DashboardCard>
            </div>
        </div>
    );
}
