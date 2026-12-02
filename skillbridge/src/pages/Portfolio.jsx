import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Compass, GraduationCap } from 'lucide-react';
import { api } from '../services/api';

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
                    student: { ...user, year: '3rd', dept: 'CSE' },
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
    const displayName = student?.name || localStorage.getItem('student_name') || 'RMKCET Student';

    if (loading) {
        return (
            <div className="container page-layout flex-center" style={{ flexDirection: 'column', gap: '1rem', minHeight: '70vh' }}>
                <div className="spinner-lg" />
                <p style={{ color: 'var(--text-muted)' }}>Loading your portfolio...</p>
            </div>
        );
    }

    return (
        <div className="container page-layout animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Student Portfolio</h1>
                <p className="page-subtitle">Your unified academic profile, showcase projects, and saved learning roadmaps.</p>
            </div>

            <div className="grid-portfolio">
                {/* Profile Card */}
                <div className="card-static" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                    <img
                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=00d4aa&color=04101a&size=140`}
                        alt={displayName}
                        style={{
                            width: 108,
                            height: 108,
                            borderRadius: '50%',
                            marginBottom: '1.25rem',
                            border: '3px solid var(--bg-elevated)',
                            boxShadow: '0 0 0 2px var(--accent-purple), 0 12px 24px -6px var(--accent-purple-glow)'
                        }}
                    />
                    <div className="badge badge-teal" style={{ marginBottom: '0.65rem' }}>
                        <GraduationCap size={13} />
                        <span>{student?.role || 'Student'}</span>
                    </div>
                    <h2 style={{ fontSize: '1.4rem', marginBottom: '0.3rem' }}>{displayName}</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                        {student ? `${student.year} Year, B.Tech ${student.dept}` : 'Engineering Student'} <br /> RMKCET
                    </p>

                    <div style={{ display: 'flex', gap: '0.6rem', marginBottom: '1.75rem' }}>
                        <a href={student?.email ? `mailto:${student.email}` : '#'} className="btn-icon" aria-label="Email"><Mail size={17} /></a>
                        <button type="button" className="btn-icon" aria-label="GitHub"><Github size={17} /></button>
                        <button type="button" className="btn-icon" aria-label="LinkedIn"><Linkedin size={17} /></button>
                    </div>

                    <div style={{ width: '100%', textAlign: 'left', borderTop: '1px solid var(--border-color)', paddingTop: '1.35rem' }}>
                        <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.85rem', letterSpacing: '0.06em' }}>Top Skills</h4>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                            <span className="badge">React.js</span>
                            <span className="badge">Python</span>
                            <span className="badge">Machine Learning</span>
                            <span className="badge">UI/UX Design</span>
                        </div>
                    </div>
                </div>

                {/* Projects & Progress */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card-static">
                        <h3 style={{ fontSize: '1.15rem', marginBottom: '1.25rem' }}>Academic Progress</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                            <div>
                                <div className="flex-between" style={{ marginBottom: '0.45rem' }}>
                                    <span style={{ fontWeight: 500, fontSize: '0.92rem' }}>Overall CGPA</span>
                                    <span style={{ color: 'var(--accent-teal-text)', fontWeight: 700 }}>8.92</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--border-color)', borderRadius: '999px', overflow: 'hidden' }}>
                                    <div style={{ width: '89.2%', height: '100%', background: 'linear-gradient(90deg, var(--accent-teal-bright), var(--accent-blue))', borderRadius: '999px' }} />
                                </div>
                            </div>
                            <div>
                                <div className="flex-between" style={{ marginBottom: '0.45rem' }}>
                                    <span style={{ fontWeight: 500, fontSize: '0.92rem' }}>Attendance</span>
                                    <span style={{ color: 'var(--accent-purple)', fontWeight: 700 }}>92%</span>
                                </div>
                                <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--border-color)', borderRadius: '999px', overflow: 'hidden' }}>
                                    <div style={{ width: '92%', height: '100%', background: 'linear-gradient(90deg, var(--accent-purple), var(--accent-blue))', borderRadius: '999px' }} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card-static">
                        <h3 style={{ fontSize: '1.15rem', marginBottom: '1.25rem' }}>Showcase Projects</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                            {projects.length === 0 ? (
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No projects added yet. Generate one in Project Architect!</p>
                            ) : projects.map(proj => (
                                <div key={proj.id} style={{ padding: '1.05rem', background: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '13px' }}>
                                    <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                                        <h4 style={{ fontSize: '1rem', textTransform: 'capitalize' }}>{proj.domain} Project</h4>
                                        <span className="badge">{proj.domain.toUpperCase()}</span>
                                    </div>
                                    <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card-static">
                        <h3 style={{ fontSize: '1.15rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Compass size={19} style={{ color: 'var(--accent-teal-text)' }} />
                            <span>Saved Skill Paths</span>
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                            {skillPaths && skillPaths.length === 0 ? (
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No skill paths generated yet. Auto-saved when created in Skill Path!</p>
                            ) : skillPaths && skillPaths.map(path => (
                                <div key={path.id} style={{ padding: '1.05rem', backgroundColor: 'var(--surface-subtle)', borderRadius: '13px', border: '1px solid var(--border-color)' }}>
                                    <div className="flex-between" style={{ marginBottom: '0.45rem', flexWrap: 'wrap' }}>
                                        <h4 style={{ fontSize: '1rem', textTransform: 'capitalize' }}>Goal: {path.goal}</h4>
                                        <span className="badge badge-teal">
                                            {path.roadmap && path.roadmap.weeks ? `${path.roadmap.weeks.length} Weeks Roadmap` : 'Roadmap Saved'}
                                        </span>
                                    </div>
                                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                                        Domain: {path.domain} • Time: {path.time_available}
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
