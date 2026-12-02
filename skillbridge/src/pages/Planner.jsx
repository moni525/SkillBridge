import { useState } from 'react';
import { Sparkles, Layout, Brain, Users, Package, Rocket, AlertCircle, CheckCircle2 } from 'lucide-react';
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
            setError('Please select a project domain first.');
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
                setError(data.message || "Failed to generate plan.");
            }
        } catch (err) {
            console.error('Error saving project', err);
            setError("Ensure you are logged in and connected to the backend.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="container page-layout animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Project Architect</h1>
                <p className="page-subtitle">Turn your engineering idea into an actionable execution roadmap with AI.</p>
            </div>

            <div className="grid-2" style={{ alignItems: 'start' }}>
                <div className="card-static glass">
                    <h3 style={{ marginBottom: '1.35rem', fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                        <Brain size={20} style={{ color: 'var(--accent-teal-text)' }} />
                        <span>Describe Your Idea</span>
                    </h3>

                    {error && (
                        <div className="alert-banner error">
                            <AlertCircle size={17} />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handlePlan}>
                        <CustomSelect
                            label="Project Domain"
                            options={domainOptions}
                            value={domain}
                            onChange={(e) => setDomain(e.target.value)}
                            placeholder="Select Project Domain..."
                        />
                        <div className="input-group">
                            <label className="input-label" htmlFor="planner-idea">Project Description</label>
                            <textarea
                                id="planner-idea"
                                className="input-field"
                                rows="5"
                                placeholder="E.g., A smart campus entry system using RFID and facial recognition..."
                                value={idea}
                                onChange={(e) => setIdea(e.target.value)}
                                required
                                disabled={isGenerating}
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} disabled={isGenerating}>
                            {isGenerating ? (
                                <>
                                    <span className="spinner" />
                                    <span>Architecting Plan...</span>
                                </>
                            ) : (
                                <>
                                    <Sparkles size={17} />
                                    <span>Generate AI Plan</span>
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {!showPlan && !isGenerating && (
                    <div className="card-static flex-center" style={{ flexDirection: 'column', textAlign: 'center', minHeight: '340px', gap: '0.75rem', opacity: 0.78 }}>
                        <div style={{ width: 56, height: 56, borderRadius: '16px', background: 'var(--surface-subtle)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-teal-text)' }}>
                            <Rocket size={26} />
                        </div>
                        <h3 style={{ fontSize: '1.08rem' }}>AI Blueprint Preview</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '320px' }}>
                            Choose a domain and describe your concept to receive weekly milestones, suggested campus mentors, lab resources, and a resume pitch.
                        </p>
                    </div>
                )}

                {isGenerating && (
                    <div className="card-static flex-center" style={{ flexDirection: 'column', minHeight: '340px', gap: '1rem' }}>
                        <div className="spinner-lg" />
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>Structuring milestones, mentors &amp; lab needs...</p>
                    </div>
                )}

                {showPlan && planData && !isGenerating && (
                    <div className="card-static animate-fade-in" style={{ borderColor: 'rgba(0, 212, 170, 0.35)' }}>
                        <h3 style={{ marginBottom: '1.25rem', fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Sparkles size={19} style={{ color: 'var(--accent-teal-text)' }} />
                            <span>Your Structured AI Plan</span>
                        </h3>

                        <div style={{ display: 'flex', gap: '0.4rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.35rem', overflowX: 'auto', paddingBottom: '0.65rem' }}>
                            {[
                                { id: 'roadmap', icon: <Rocket size={15} />, label: 'Roadmap' },
                                { id: 'mentors', icon: <Users size={15} />, label: 'Mentors' },
                                { id: 'resources', icon: <Package size={15} />, label: 'Resources' },
                                { id: 'resume', icon: <Layout size={15} />, label: 'Resume' }
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    style={{
                                        padding: '0.52rem 0.9rem',
                                        background: activeTab === tab.id ? 'rgba(0, 212, 170, 0.12)' : 'transparent',
                                        border: activeTab === tab.id ? '1px solid rgba(0, 212, 170, 0.3)' : '1px solid transparent',
                                        borderRadius: '9px',
                                        color: activeTab === tab.id ? 'var(--accent-teal-text)' : 'var(--text-muted)',
                                        fontWeight: activeTab === tab.id ? 600 : 500,
                                        fontSize: '0.86rem',
                                        cursor: 'pointer',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.45rem',
                                        whiteSpace: 'nowrap',
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    {tab.icon} {tab.label}
                                </button>
                            ))}
                        </div>

                        {activeTab === 'roadmap' && (
                            <div className="animate-fade-in">
                                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '1.35rem' }}>
                                    {planData.tech_stack?.map((tech, i) => (
                                        <span key={i} className="badge">{tech}</span>
                                    ))}
                                </div>

                                <h4 style={{ fontSize: '0.96rem', marginBottom: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Rocket size={17} style={{ color: 'var(--accent-teal-text)' }} />
                                    <span>Execution Milestones</span>
                                </h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                                    {planData.weekly_tasks?.map((week, i) => (
                                        <div key={i} style={{ padding: '1rem 1.15rem', backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '12px' }}>
                                            <div style={{ marginBottom: '0.35rem' }}>
                                                <strong style={{ color: 'var(--accent-teal-text)', fontSize: '0.78rem', letterSpacing: '0.05em' }}>PHASE {week.week}</strong>
                                            </div>
                                            <h5 style={{ fontSize: '1rem', marginBottom: '0.35rem' }}>{week.task}</h5>
                                            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>{week.details}</p>
                                        </div>
                                    ))}
                                </div>

                                {planData.risk_warnings && planData.risk_warnings.length > 0 && (
                                    <div style={{ marginTop: '1.25rem', padding: '1rem', backgroundColor: 'var(--danger-bg)', borderLeft: '3px solid var(--danger)', borderRadius: '0 12px 12px 0' }}>
                                        <h4 style={{ color: 'var(--danger)', fontSize: '0.85rem', marginBottom: '0.45rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                                            <AlertCircle size={15} /> Potential Risks &amp; Warnings
                                        </h4>
                                        <ul style={{ listStylePosition: 'inside', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                                            {planData.risk_warnings.map((risk, i) => <li key={i}>{risk}</li>)}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'mentors' && (
                            <div className="animate-fade-in">
                                <h4 style={{ fontSize: '0.96rem', marginBottom: '0.9rem' }}>Suggested Campus Mentors</h4>
                                {planData.mentors_suggested?.map((mentor, i) => (
                                    <div key={i} style={{ padding: '1rem', backgroundColor: 'rgba(139, 92, 246, 0.08)', borderRadius: '12px', border: '1px solid rgba(139, 92, 246, 0.22)', marginBottom: '0.75rem' }}>
                                        <strong style={{ display: 'block', fontSize: '1rem', color: 'var(--text-color)' }}>{mentor.name}</strong>
                                        <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{mentor.reason}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'resources' && (
                            <div className="animate-fade-in">
                                <h4 style={{ fontSize: '0.96rem', marginBottom: '0.9rem' }}>Required Campus Labs</h4>
                                {planData.resources_needed?.map((lab, i) => (
                                    <div key={i} style={{ padding: '1rem', backgroundColor: 'rgba(0, 212, 170, 0.08)', borderRadius: '12px', border: '1px solid rgba(0, 212, 170, 0.24)', marginBottom: '0.75rem' }}>
                                        <strong style={{ display: 'block', fontSize: '1rem', color: 'var(--text-color)' }}>{lab.name}</strong>
                                        <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{lab.reason}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'resume' && (
                            <div className="animate-fade-in">
                                <h4 style={{ fontSize: '0.96rem', marginBottom: '0.75rem' }}>Resume Elevator Pitch</h4>
                                <div style={{ padding: '1.25rem', backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border-color)', borderRadius: '12px', fontStyle: 'italic', color: 'var(--text-color)', lineHeight: 1.6, fontSize: '0.92rem' }}>
                                    "{planData.resume_description}"
                                </div>

                                <h4 style={{ fontSize: '0.96rem', marginTop: '1.35rem', marginBottom: '0.65rem' }}>Skills to be Gained</h4>
                                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                                    {planData.required_skills?.map((skill, i) => (
                                        <span key={i} className="badge badge-teal">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--accent-teal-text)', fontSize: '0.88rem', fontWeight: 600 }}>
                            <CheckCircle2 size={17} />
                            <span>Plan Saved to Dashboard</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
