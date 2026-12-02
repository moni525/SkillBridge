import { useState } from 'react';
import { Layout, Users, Package, Rocket, AlertCircle, CheckCircle2 } from 'lucide-react';
import { api } from '../services/api';
import CustomSelect from '../components/CustomSelect';

export default function Planner() {
    const [idea, setIdea] = useState('');
    const [domain, setDomain] = useState('');
    const [showPlan, setShowPlan] = useState(false);
    const [planData, setPlanData] = useState(null);
    const [activeTab, setActiveTab] = useState('roadmap');
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState('');

    const domainOptions = [
        { value: 'ai', label: 'Artificial Intelligence' },
        { value: 'cloud', label: 'Cloud Computing' },
        { value: 'iot', label: 'Internet of Things' },
        { value: 'web', label: 'Web Development' },
        { value: 'core', label: 'Core Electronics' }
    ];

    const handlePlan = async (e) => {
        e.preventDefault();
        setError('');
        if (!domain) {
            setError('Select a project domain first');
            return;
        }
        setIsGenerating(true);

        try {
            const data = await api.saveProject({ title: `${domain.toUpperCase()} Project`, description: idea, domain });
            if (data.success) {
                setPlanData(data.plan);
                setShowPlan(true);
                setActiveTab('roadmap');
            } else {
                setError(data.message || "Failed to generate plan");
            }
        } catch (err) {
            console.error('Error saving project', err);
            setError("Sign in required to generate a project plan");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="container page-layout animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Project planner</h1>
                <p className="page-subtitle">Scope milestones, campus mentors, lab equipment, and resume summary</p>
            </div>

            <div className="grid-2" style={{ alignItems: 'start' }}>
                <div className="card-static">
                    <h3 style={{ marginBottom: '16px', fontSize: '15px', fontWeight: 500 }}>
                        Project brief
                    </h3>

                    {error && (
                        <div className="alert-banner error">
                            <AlertCircle size={16} strokeWidth={1.5} />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handlePlan}>
                        <CustomSelect
                            label="Domain"
                            options={domainOptions}
                            value={domain}
                            onChange={(e) => setDomain(e.target.value)}
                            placeholder="Select domain"
                        />
                        <div className="input-group">
                            <label className="input-label" htmlFor="planner-idea">Description</label>
                            <textarea
                                id="planner-idea"
                                className="input-field"
                                rows="5"
                                placeholder="Smart campus entry system using RFID and camera verification"
                                value={idea}
                                onChange={(e) => setIdea(e.target.value)}
                                required
                                disabled={isGenerating}
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isGenerating}>
                            {isGenerating ? (
                                <>
                                    <span className="spinner" />
                                    <span>Generating plan</span>
                                </>
                            ) : (
                                <span>Generate plan</span>
                            )}
                        </button>
                    </form>
                </div>

                {!showPlan && !isGenerating && (
                    <div className="card-static flex-center" style={{ flexDirection: 'column', textAlign: 'center', minHeight: '320px', gap: '8px' }}>
                        <Rocket size={18} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
                        <h3 style={{ fontSize: '15px', fontWeight: 500 }}>Execution blueprint</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '13px', maxWidth: '300px' }}>
                            Choose a domain and describe your project to generate weekly phases, mentor suggestions, and lab needs.
                        </p>
                    </div>
                )}

                {isGenerating && (
                    <div className="card-static flex-center" style={{ flexDirection: 'column', minHeight: '320px', gap: '12px' }}>
                        <div className="spinner-lg" />
                        <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Building milestones and resource plan</p>
                    </div>
                )}

                {showPlan && planData && !isGenerating && (
                    <div className="card-static animate-fade-in">
                        <div className="flex-between" style={{ marginBottom: '16px' }}>
                            <h3 style={{ fontSize: '15px', fontWeight: 500 }}>Structured plan</h3>
                            <span className="status-inline">
                                <CheckCircle2 size={16} strokeWidth={1.5} style={{ color: 'var(--positive)' }} />
                                <span>Saved</span>
                            </span>
                        </div>

                        <div style={{ display: 'flex', gap: '4px', borderBottom: '1px solid var(--border-color)', marginBottom: '16px', overflowX: 'auto', paddingBottom: '12px' }}>
                            {[
                                { id: 'roadmap', icon: <Rocket size={16} strokeWidth={1.5} />, label: 'Roadmap' },
                                { id: 'mentors', icon: <Users size={16} strokeWidth={1.5} />, label: 'Mentors' },
                                { id: 'resources', icon: <Package size={16} strokeWidth={1.5} />, label: 'Resources' },
                                { id: 'resume', icon: <Layout size={16} strokeWidth={1.5} />, label: 'Resume' }
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`filter-pill ${activeTab === tab.id ? 'active' : ''}`}
                                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                                >
                                    {tab.icon}
                                    <span>{tab.label}</span>
                                </button>
                            ))}
                        </div>

                        {activeTab === 'roadmap' && (
                            <div className="animate-fade-in">
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                                    {planData.tech_stack?.map((tech, i) => (
                                        <span key={i} className="tag">{tech}</span>
                                    ))}
                                </div>

                                <h4 style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: '12px' }}>
                                    Execution milestones
                                </h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    {planData.weekly_tasks?.map((week, i) => (
                                        <div key={i} style={{ padding: '12px', backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                                            <div className="mono" style={{ color: 'var(--accent-text)', fontSize: '12px', marginBottom: '4px' }}>
                                                Phase {week.week}
                                            </div>
                                            <h5 style={{ fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>{week.task}</h5>
                                            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{week.details}</p>
                                        </div>
                                    ))}
                                </div>

                                {planData.risk_warnings && planData.risk_warnings.length > 0 && (
                                    <div style={{ marginTop: '16px', padding: '12px', backgroundColor: 'var(--danger-bg)', border: '1px solid var(--danger-border)', borderRadius: '8px' }}>
                                        <h4 style={{ color: 'var(--danger)', fontSize: '13px', fontWeight: 500, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <AlertCircle size={16} strokeWidth={1.5} />
                                            <span>Potential risks</span>
                                        </h4>
                                        <ul style={{ listStylePosition: 'inside', fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                            {planData.risk_warnings.map((risk, i) => <li key={i}>{risk}</li>)}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'mentors' && (
                            <div className="animate-fade-in">
                                <h4 style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: '12px' }}>Suggested campus mentors</h4>
                                {planData.mentors_suggested?.map((mentor, i) => (
                                    <div key={i} style={{ padding: '12px', backgroundColor: 'var(--surface-subtle)', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '8px' }}>
                                        <strong style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: 'var(--text-color)' }}>{mentor.name}</strong>
                                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>{mentor.reason}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'resources' && (
                            <div className="animate-fade-in">
                                <h4 style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: '12px' }}>Required campus labs</h4>
                                {planData.resources_needed?.map((lab, i) => (
                                    <div key={i} style={{ padding: '12px', backgroundColor: 'var(--surface-subtle)', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '8px' }}>
                                        <strong style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: 'var(--text-color)' }}>{lab.name}</strong>
                                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>{lab.reason}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'resume' && (
                            <div className="animate-fade-in">
                                <h4 style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: '8px' }}>Resume summary</h4>
                                <div style={{ padding: '16px', backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-color)', lineHeight: 1.55, fontSize: '14px' }}>
                                    {planData.resume_description}
                                </div>

                                <h4 style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', marginTop: '16px', marginBottom: '8px' }}>Skills covered</h4>
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                    {planData.required_skills?.map((skill, i) => (
                                        <span key={i} className="tag tag-accent">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
