import { useState, useEffect } from 'react';
import { Compass, CheckCircle2, Circle, AlertCircle } from 'lucide-react';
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
                setError(data.message || 'Failed to generate skill path');
            }
        } catch (err) {
            console.error('Skill Path Gen Error:', err);
            setError('Connection failed. Check backend server status');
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
                setFeedback('Progress saved');
                await fetchActivePath();
            } else {
                setError(data.message || "Failed to save progress");
            }
        } catch (err) {
            console.error("Update error:", err);
            setError("Failed to save progress. Check connection");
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
                setError("Failed to generate easier path");
            }
        } catch (err) {
            console.error("Easier path error", err);
            setError("Connection error reaching server");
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
            <div className="page-header">
                <h1 className="page-title">Skill path</h1>
                <p className="page-subtitle">Weekly learning roadmap with task tracking and pace adjustment</p>
            </div>

            <div className="grid-2" style={{ alignItems: 'start' }}>
                <div className="card-static">
                    <h3 style={{ fontSize: '15px', fontWeight: 500, marginBottom: '16px' }}>
                        Configure roadmap
                    </h3>

                    {error && (
                        <div className="alert-banner error">
                            <AlertCircle size={16} strokeWidth={1.5} />
                            <span>{error}</span>
                        </div>
                    )}

                    {feedback && (
                        <div className="alert-banner success">
                            <CheckCircle2 size={16} strokeWidth={1.5} />
                            <span>{feedback}</span>
                        </div>
                    )}

                    <form onSubmit={handleGenerate}>
                        <div className="input-group">
                            <label className="input-label" htmlFor="skill-goal">Career goal</label>
                            <input
                                id="skill-goal"
                                type="text"
                                name="goal"
                                className="input-field"
                                placeholder="Full Stack Developer"
                                value={formData.goal}
                                onChange={handleChange}
                                required
                                disabled={loading}
                            />
                        </div>

                        <div className="input-group">
                            <label className="input-label" htmlFor="skill-current">Current skills</label>
                            <input
                                id="skill-current"
                                type="text"
                                name="current_skills"
                                className="input-field"
                                placeholder="HTML, CSS, Python"
                                value={formData.current_skills}
                                onChange={handleChange}
                                disabled={loading}
                            />
                        </div>

                        <div className="grid-2" style={{ gap: '12px' }}>
                            <CustomSelect
                                label="Weekly pace"
                                options={timeOptions}
                                value={formData.time_available}
                                onChange={(e) => setFormData({ ...formData, time_available: e.target.value })}
                            />
                            <CustomSelect
                                label="Domain"
                                options={domainOptions}
                                value={formData.domain}
                                onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
                            {loading ? (
                                <>
                                    <span className="spinner" />
                                    <span>Generating roadmap</span>
                                </>
                            ) : (
                                <span>{activePath ? 'Generate new path' : 'Generate skill path'}</span>
                            )}
                        </button>
                    </form>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {!loading && !activePath && !generatingEasier && (
                        <div className="card-static flex-center" style={{ minHeight: '320px', flexDirection: 'column', textAlign: 'center', gap: '8px' }}>
                            <Compass size={18} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
                            <h3 style={{ fontSize: '15px', fontWeight: 500 }}>Roadmap tracker</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '13px', maxWidth: '300px' }}>
                                Enter a goal and weekly availability to build a structured multi-week checklist.
                            </p>
                        </div>
                    )}

                    {(loading || generatingEasier) && (
                        <div className="card-static flex-center" style={{ minHeight: '320px', flexDirection: 'column', gap: '12px' }}>
                            <div className="spinner-lg" />
                            <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
                                {generatingEasier ? 'Adjusting roadmap pace' : 'Building weekly roadmap'}
                            </p>
                        </div>
                    )}

                    {!loading && !generatingEasier && activePath && (
                        <div className="roadmap-container animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '700px', overflowY: 'auto', paddingRight: '4px' }}>
                            <div className="card-static" style={{ padding: '20px' }}>
                                <div className="flex-between" style={{ marginBottom: '12px' }}>
                                    <div>
                                        <h3 style={{ fontSize: '15px', fontWeight: 500 }}>Active tracker</h3>
                                        <p className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                                            {completedTasksCount}/{totalTasks} tasks
                                        </p>
                                    </div>
                                    <span className="mono" style={{ fontWeight: 500, color: 'var(--accent-text)', fontSize: '16px' }}>
                                        {progressPercent}%
                                    </span>
                                </div>
                                <div style={{ width: '100%', backgroundColor: 'var(--bg-raised)', height: '6px', borderRadius: '999px', overflow: 'hidden' }}>
                                    <div style={{ width: `${progressPercent}%`, backgroundColor: 'var(--accent)', height: '100%', borderRadius: '999px', transition: 'width 400ms var(--ease)' }} />
                                </div>

                                {suggestEasier && (
                                    <div className="animate-fade-in" style={{ marginTop: '16px', padding: '12px', backgroundColor: 'var(--warning-bg)', border: '1px solid var(--warning-border)', borderRadius: '8px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                                        <AlertCircle size={16} strokeWidth={1.5} style={{ color: 'var(--warning)', flexShrink: 0, marginTop: '2px' }} />
                                        <div>
                                            <p style={{ fontSize: '13px', color: 'var(--text-color)', marginBottom: '4px', fontWeight: 500 }}>Pace adjustment available</p>
                                            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>Several tasks rolled over. You can regenerate this roadmap with lighter weekly milestones.</p>
                                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                                <button type="button" onClick={handleRequestEasier} className="btn btn-primary" style={{ height: '32px', padding: '0 12px', fontSize: '13px' }}>Simplify roadmap</button>
                                                <button type="button" onClick={() => setSuggestEasier(false)} className="btn btn-secondary" style={{ height: '32px', padding: '0 12px', fontSize: '13px' }}>Keep current</button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {Object.entries(activePath.tasks_by_week).map(([weekNum, tasks]) => {
                                const weekDetails = activePath.roadmap?.weeks?.find(w => w.week_number === parseInt(weekNum, 10)) || {};
                                const weekLabel = String(weekNum).padStart(2, '0');

                                return (
                                    <div key={weekNum} className="card-static" style={{ padding: '20px' }}>
                                        <div className="flex-between" style={{ marginBottom: '12px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
                                            <div>
                                                <span className="mono" style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '2px' }}>
                                                    Wk {weekLabel}
                                                </span>
                                                <h4 style={{ fontSize: '15px', fontWeight: 500 }}>
                                                    {weekDetails.focus || 'Development phase'}
                                                </h4>
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                            {tasks && tasks.length > 0 && (
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                                    {tasks.map(task => (
                                                        <div
                                                            key={task.id}
                                                            onClick={() => { if (task.status === 'pending') toggleTask(task.id); }}
                                                            style={{
                                                                display: 'flex',
                                                                gap: '10px',
                                                                alignItems: 'center',
                                                                padding: '8px 10px',
                                                                borderRadius: '8px',
                                                                border: '1px solid var(--border-color)',
                                                                cursor: task.status === 'pending' ? 'pointer' : 'default',
                                                                backgroundColor: taskStatus[task.id] ? 'var(--bg-raised)' : 'var(--surface-subtle)',
                                                                transition: 'background-color 150ms var(--ease)'
                                                            }}
                                                        >
                                                            <div style={{ flexShrink: 0, display: 'flex' }}>
                                                                {taskStatus[task.id] ? (
                                                                    <CheckCircle2 size={16} strokeWidth={1.5} style={{ color: 'var(--accent-text)' }} />
                                                                ) : (
                                                                    <Circle size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
                                                                )}
                                                            </div>
                                                            <span style={{
                                                                fontSize: '13px',
                                                                color: taskStatus[task.id] ? 'var(--text-muted)' : 'var(--text-color)',
                                                                textDecoration: taskStatus[task.id] ? 'line-through' : 'none'
                                                            }}>
                                                                {task.task_text}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            {weekDetails.resources && weekDetails.resources.length > 0 && (
                                                <div style={{ paddingTop: '8px', borderTop: '1px solid var(--border-color)' }}>
                                                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '2px' }}>Reference</p>
                                                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{weekDetails.resources[0]}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}

                            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    disabled={updatingProgress || progressPercent === 100}
                                    onClick={handleUpdateProgress}
                                >
                                    {updatingProgress ? 'Saving' : 'Save progress'}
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
