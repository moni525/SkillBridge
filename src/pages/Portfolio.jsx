import { useState, useEffect } from 'react';
import { Mail, Compass, FolderKanban } from 'lucide-react';
import { api } from '../services/api';

function getInitials(name) {
    if (!name) return 'SB';
    const parts = name.trim().split(/\s+/);
    return parts.slice(0, 2).map((p) => p[0].toUpperCase()).join('');
}

export default function Portfolio() {
    const [portfolio, setPortfolio] = useState({ student: null, projects: [], skillPaths: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPortfolioData = async () => {
            try {
                const user = await api.getMe();
                const projects = await api.getMyProjects();
                const skillPaths = await api.getMySkillPaths();

                setPortfolio({
                    student: user || null,
                    projects: Array.isArray(projects) ? projects : [],
                    skillPaths: Array.isArray(skillPaths) ? skillPaths : []
                });
            } catch (err) {
                console.error("Error fetching portfolio:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchPortfolioData();
    }, []);

    const { student, projects, skillPaths } = portfolio;
    const displayName = student?.name || localStorage.getItem('student_name') || 'Student';
    const displayRole = student?.role || localStorage.getItem('role') || 'student';

    if (loading) {
        return (
            <div className="container page-layout flex-center" style={{ flexDirection: 'column', gap: '12px', minHeight: '70vh' }}>
                <div className="spinner-lg" />
                <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Loading portfolio</p>
            </div>
        );
    }

    return (
        <div className="container page-layout animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Portfolio</h1>
                <p className="page-subtitle">Account summary, saved project plans, and learning roadmaps</p>
            </div>

            <div className="grid-portfolio">
                {/* Profile Card */}
                <div className="card-static" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div
                            className="mono"
                            style={{
                                width: 48,
                                height: 48,
                                borderRadius: '10px',
                                background: 'var(--bg-raised)',
                                border: '1px solid var(--border-strong)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '15px',
                                fontWeight: 500,
                                flexShrink: 0
                            }}
                        >
                            {getInitials(displayName)}
                        </div>
                        <div style={{ minWidth: 0 }}>
                            <h2 style={{ fontSize: '18px', fontWeight: 500, marginBottom: '2px' }}>{displayName}</h2>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
                                {displayRole.charAt(0).toUpperCase() + displayRole.slice(1)} · RMKCET
                            </p>
                        </div>
                    </div>

                    {student?.email && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 12px', background: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                            <Mail size={16} strokeWidth={1.5} style={{ flexShrink: 0 }} />
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{student.email}</span>
                        </div>
                    )}

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', paddingTop: '12px', borderTop: '1px solid var(--border-color)' }}>
                        <div style={{ padding: '12px', background: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Projects</p>
                            <p className="tabular" style={{ fontSize: '20px', fontWeight: 500 }}>{projects.length}</p>
                        </div>
                        <div style={{ padding: '12px', background: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Skill paths</p>
                            <p className="tabular" style={{ fontSize: '20px', fontWeight: 500 }}>{skillPaths.length}</p>
                        </div>
                    </div>
                </div>

                {/* Saved Work */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="card-static">
                        <div className="flex-between" style={{ marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid var(--border-color)' }}>
                            <h3 style={{ fontSize: '15px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <FolderKanban size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
                                <span>Saved projects</span>
                            </h3>
                            <span className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{projects.length}</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {projects.length === 0 ? (
                                <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>No projects saved yet</p>
                            ) : projects.map(proj => (
                                <div key={proj.id} style={{ padding: '12px', background: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                                    <div className="flex-between" style={{ marginBottom: '4px' }}>
                                        <h4 style={{ fontSize: '14px', fontWeight: 500, textTransform: 'capitalize' }}>{proj.domain} project</h4>
                                        <span className="tag">{proj.domain}</span>
                                    </div>
                                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card-static">
                        <div className="flex-between" style={{ marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid var(--border-color)' }}>
                            <h3 style={{ fontSize: '15px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Compass size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
                                <span>Saved skill paths</span>
                            </h3>
                            <span className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{skillPaths.length}</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {skillPaths.length === 0 ? (
                                <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>No skill paths generated yet</p>
                            ) : skillPaths.map(path => (
                                <div key={path.id} style={{ padding: '12px', backgroundColor: 'var(--surface-subtle)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                                    <div className="flex-between" style={{ marginBottom: '4px', flexWrap: 'wrap' }}>
                                        <h4 style={{ fontSize: '14px', fontWeight: 500 }}>{path.goal}</h4>
                                        <span className="tag tag-accent mono">
                                            {path.roadmap && path.roadmap.weeks ? `${path.roadmap.weeks.length} wks` : 'Saved'}
                                        </span>
                                    </div>
                                    <p className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                                        {path.domain} · {path.time_available}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
