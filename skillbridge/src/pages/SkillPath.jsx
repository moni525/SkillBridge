import { useState, useEffect } from 'react';
import { Compass, Sparkles, Calendar, CheckCircle2, Circle, AlertCircle, BarChart3, Target } from 'lucide-react';
import { api } from '../services/api';
import CustomSelect from '../components/CustomSelect';

export default function SkillPath() {
    const [formData, setFormData] = useState({
        goal: '',
        current_skills: '',
        time_available: '10 hours/week',
        domain: 'Artificial Intelligence'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [feedback, setFeedback] = useState('');

    // Active Path State
    const [activePath, setActivePath] = useState(null);
    const [taskStatus, setTaskStatus] = useState({});
    const [updatingProgress, setUpdatingProgress] = useState(false);
    const [suggestEasier, setSuggestEasier] = useState(false);
    const [generatingEasier, setGeneratingEasier] = useState(false);

    const timeOptions = [
        { value: '5 hours/week', label: '5 hours/week' },
        { value: '10 hours/week', label: '10 hours/week' },
        { value: '20 hours/week', label: '20 hours/week' },
        { value: 'Full Time', label: 'Full Time' }
    ];

    const domainOptions = [
        { value: 'Frontend', label: 'Frontend Dev' },
        { value: 'Backend', label: 'Backend Dev' },
        { value: 'Full Stack', label: 'Full Stack' },
        { value: 'Artificial Intelligence', label: 'AI / ML' },
        { value: 'Cloud Computing', label: 'Cloud Computing' },
        { value: 'Data Science', label: 'Data Science' },
        { value: 'Cybersecurity', label: 'Cybersecurity' }
    ];

    const fetchActivePath = async () => {
        try {
            const data = await api.getActiveSkillPath();
            if (data.has_active_path) {
                setActivePath(data.path);
                const initialStatus = {};
                Object.values(data.path.tasks_by_week).forEach(weekTasks => {
                    weekTasks.forEach(task => {
                        initialStatus[task.id] = task.status === 'completed';
                    });
                });
                setTaskStatus(initialStatus);
            } else {
                setActivePath(null);
            }
        } catch (err) {
            console.error("Failed to fetch active path", err);
        }
    };

    useEffect(() => {
        fetchActivePath();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleGenerate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setFeedback('');

        try {
            const data = await api.generateSkillPath(formData);
            if (data.success) {
                await fetchActivePath();
            } else {
                setError(data.message || 'Failed to generate skill path.');
            }
        } catch (err) {
            console.error('Skill Path Gen Error:', err);
            setError('Connection failed. Please check the backend server.');
        } finally {
            setLoading(false);
        }
    };

    const toggleTask = (taskId) => {
        setTaskStatus(prev => ({ ...prev, [taskId]: !prev[taskId] }));
    };

    const handleUpdateProgress = async () => {
        if (!activePath) return;
        setUpdatingProgress(true);
        setFeedback('');
        setError('');

        try {
            const completedIds = [];
            const pendingIds = [];

            Object.values(activePath.tasks_by_week).forEach(weekTasks => {
                weekTasks.forEach(task => {
                    if (task.status === 'pending') {
                        if (taskStatus[task.id]) {
                            completedIds.push(task.id);
                        } else {
                            pendingIds.push(task.id);
                        }
                    }
                });
            });

            if (completedIds.length === 0 && pendingIds.length === 0) {
                setUpdatingProgress(false);
                return;
            }

            const data = await api.updateSkillTasks(completedIds, pendingIds);

            if (data.success) {
                if (data.suggest_easier) {
                    setSuggestEasier(true);
                }
                setFeedback('Progress saved!');
                await fetchActivePath();
            } else {
                setError(data.message || "Failed to save progress.");
            }
        } catch (err) {
            console.error("Update error:", err);
            setError("Failed to save progress. Please check your connection or server status.");
        } finally {
            setUpdatingProgress(false);
        }
    };

    const handleRequestEasier = async () => {
        if (!activePath) return;
        setGeneratingEasier(true);
        setSuggestEasier(false);
        setError('');
        try {
            const data = await api.requestEasierPath(activePath.id);
            if (data.success) {
                await fetchActivePath();
            } else {
                setError("Failed to generate easier path.");
            }
        } catch (err) {
            console.error("Easier path error", err);
            setError("Connection error trying to reach AI.");
        } finally {
            setGeneratingEasier(false);
        }
    };

    let totalTasks = 0;
    let completedTasksCount = 0;
    if (activePath) {
        Object.values(activePath.tasks_by_week).forEach(weekTasks => {
            weekTasks.forEach(task => {
                totalTasks++;
                if (task.status === 'completed') completedTasksCount++;
            });
        });
    }
    const progressPercent = totalTasks === 0 ? 0 : Math.round((completedTasksCount / totalTasks) * 100);

    return (
        <div className="container page-layout animate-fade-in">
            <div className="page-header" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.75rem', backgroundColor: 'rgba(0, 212, 170, 0.12)', border: '1px solid rgba(0, 212, 170, 0.25)', borderRadius: '14px', color: 'var(--accent-teal-text)', flexShrink: 0 }}>
                    <Compass size={28} />
                </div>
                <div>
                    <h1 className="page-title">Adaptive AI Skill Path</h1>
                    <p className="page-subtitle">Get a custom weekly roadmap, track your tasks, and let AI adapt to your pace.</p>
                </div>
            </div>

            <div className="grid-2" style={{ alignItems: 'start' }}>
                {/* Form Section */}
                <div className="card-static glass">
                    <h3 style={{ fontSize: '1.15rem', marginBottom: '1.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Target size={19} style={{ color: 'var(--accent-purple)' }} />
                        <span>Create New Path</span>
                    </h3>

                    {error && (
                        <div className="alert-banner error">
                            <AlertCircle size={17} />
                            <span>{error}</span>
                        </div>
                    )}

                    {feedback && (
                        <div className="alert-banner success">
                            <CheckCircle2 size={17} />
                            <span>{feedback}</span>
                        </div>
                    )}

                    <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                        <div className="input-group">
                            <label className="input-label" htmlFor="skill-goal">What is your career goal?</label>
                            <input
                                id="skill-goal"
                                type="text"
                                name="goal"
                                className="input-field"
                                placeholder="e.g. Become a Full Stack Developer"
                                value={formData.goal}
                                onChange={handleChange}
                                required
                                disabled={loading}
                            />
                        </div>

                        <div className="input-group">
                            <label className="input-label" htmlFor="skill-current">What are your current skills?</label>
                            <input
                                id="skill-current"
                                type="text"
                                name="current_skills"
                                className="input-field"
                                placeholder="e.g. Basic HTML, Python"
                                value={formData.current_skills}
                                onChange={handleChange}
                                disabled={loading}
                            />
                        </div>

                        <div className="grid-2" style={{ gap: '0.85rem' }}>
                            <CustomSelect
                                label="Time Available"
                                options={timeOptions}
                                value={formData.time_available}
                                onChange={(e) => setFormData({ ...formData, time_available: e.target.value })}
                            />
                            <CustomSelect
                                label="Preferred Domain"
                                options={domainOptions}
                                value={formData.domain}
                                onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', marginTop: '0.5rem' }}>
                            {loading ? (
                                <>
                                    <span className="spinner" />
                                    <span>Consulting Gemini AI...</span>
                                </>
                            ) : (
                                <>
                                    <span>{activePath ? 'Generate New Path' : 'Generate Skill Path'}</span>
                                    <Sparkles size={17} />
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* Tracking & Results Section */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {!loading && !activePath && !generatingEasier && (
                        <div className="card-static flex-center" style={{ minHeight: '360px', flexDirection: 'column', textAlign: 'center', gap: '0.75rem', opacity: 0.78 }}>
                            <div style={{ width: 56, height: 56, borderRadius: '16px', background: 'var(--surface-subtle)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-teal-text)' }}>
                                <Compass size={28} />
                            </div>
                            <h3 style={{ fontSize: '1.08rem' }}>Your Roadmap Appears Here</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '300px' }}>
                                Fill out your target role and weekly availability to build a personalized learning roadmap.
                            </p>
                        </div>
                    )}

                    {(loading || generatingEasier) && (
                        <div className="card-static flex-center" style={{ minHeight: '360px', flexDirection: 'column', gap: '1rem' }}>
                            <div className="spinner-lg" />
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                                {generatingEasier ? 'Re-calibrating roadmap with easier tasks...' : 'Analyzing skills and building path...'}
                            </p>
                        </div>
                    )}

                    {!loading && !generatingEasier && activePath && (
                        <div className="roadmap-container animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', maxHeight: '700px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                            <div className="card-static glass" style={{ borderBottom: '2px solid var(--accent-teal)', padding: '1.35rem' }}>
                                <div className="flex-between" style={{ marginBottom: '0.75rem' }}>
                                    <h3 style={{ fontSize: '1.12rem', display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                                        <BarChart3 size={20} style={{ color: 'var(--accent-teal-text)' }} />
                                        <span>Active Tracker</span>
                                    </h3>
                                    <span style={{ fontWeight: 700, color: 'var(--accent-teal-text)', fontSize: '1.05rem' }}>{progressPercent}%</span>
                                </div>
                                <div style={{ width: '100%', backgroundColor: 'var(--surface-subtle)', height: '9px', borderRadius: '999px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                                    <div style={{ width: `${progressPercent}%`, background: 'linear-gradient(90deg, var(--accent-teal-bright), var(--accent-blue))', height: '100%', borderRadius: '999px', transition: 'width 0.7s cubic-bezier(0.16, 1, 0.3, 1)', boxShadow: '0 0 10px var(--accent-teal-glow)' }} />
                                </div>

                                {suggestEasier && (
                                    <div className="animate-fade-in" style={{ marginTop: '1rem', padding: '1rem', backgroundColor: 'var(--warning-bg)', border: '1px solid var(--warning-border)', borderRadius: '12px', display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                                        <AlertCircle size={21} style={{ color: 'var(--warning)', flexShrink: 0, marginTop: '0.1rem' }} />
                                        <div>
                                            <p style={{ fontSize: '0.9rem', color: 'var(--text-color)', marginBottom: '0.35rem', fontWeight: 600 }}>Falling behind?</p>
                                            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>You had several tasks roll over. Would you like me to restructure your roadmap to be a bit easier so you can catch up?</p>
                                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                                <button type="button" onClick={handleRequestEasier} className="btn btn-primary" style={{ padding: '0.42rem 0.85rem', fontSize: '0.8rem' }}>Yes, make it easier</button>
                                                <button type="button" onClick={() => setSuggestEasier(false)} className="btn btn-secondary" style={{ padding: '0.42rem 0.85rem', fontSize: '0.8rem' }}>No, I&apos;ll manage</button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {Object.entries(activePath.tasks_by_week).map(([weekNum, tasks]) => {
                                const weekDetails = activePath.roadmap?.weeks?.find(w => w.week_number === parseInt(weekNum, 10)) || {};

                                return (
                                    <div key={weekNum} className="card-static glass" style={{ borderLeft: '4px solid var(--accent-purple)', padding: '1.35rem' }}>
                                        <div className="flex-between" style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.7rem' }}>
                                            <h4 style={{ fontSize: '1.05rem', color: 'var(--accent-teal-text)', display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                                                <Calendar size={17} />
                                                <span>Week {weekNum}: {weekDetails.focus || 'Development Phase'}</span>
                                            </h4>
                                        </div>

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                                            {tasks && tasks.length > 0 && (
                                                <div style={{ backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border-color)', padding: '0.9rem', borderRadius: '12px' }}>
                                                    <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.65rem' }}>Actionable Tasks</p>
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                                                        {tasks.map(task => (
                                                            <div
                                                                key={task.id}
                                                                onClick={() => { if (task.status === 'pending') toggleTask(task.id); }}
                                                                style={{
                                                                    display: 'flex',
                                                                    gap: '0.7rem',
                                                                    alignItems: 'flex-start',
                                                                    padding: '0.45rem 0.55rem',
                                                                    borderRadius: '8px',
                                                                    cursor: task.status === 'pending' ? 'pointer' : 'default',
                                                                    backgroundColor: taskStatus[task.id] ? 'rgba(0, 212, 170, 0.08)' : 'transparent',
                                                                    transition: 'background-color 0.2s ease'
                                                                }}
                                                            >
                                                                <div style={{ marginTop: '0.1rem', flexShrink: 0 }}>
                                                                    {taskStatus[task.id] ? (
                                                                        <CheckCircle2 size={17} style={{ color: 'var(--accent-teal-text)' }} />
                                                                    ) : (
                                                                        <Circle size={17} style={{ color: 'var(--text-muted)' }} />
                                                                    )}
                                                                </div>
                                                                <span style={{
                                                                    fontSize: '0.88rem',
                                                                    color: taskStatus[task.id] ? 'var(--text-muted)' : 'var(--text-color)',
                                                                    textDecoration: taskStatus[task.id] ? 'line-through' : 'none'
                                                                }}>
                                                                    {task.task_text}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {weekDetails.resources && weekDetails.resources.length > 0 && (
                                                <div>
                                                    <p style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Learning Material</p>
                                                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{weekDetails.resources[0]}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}

                            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.25rem' }}>
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    disabled={updatingProgress || progressPercent === 100}
                                    onClick={handleUpdateProgress}
                                >
                                    {updatingProgress ? 'Saving...' : 'Save & Update Progress'}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <style>{`
                .roadmap-container::-webkit-scrollbar {
                    width: 6px;
                }
                .roadmap-container::-webkit-scrollbar-thumb {
                    background-color: var(--border-strong);
                    border-radius: 3px;
                }
            `}</style>
        </div>
    );
}
