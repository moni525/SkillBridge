import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    GraduationCap,
    Briefcase,
    Eye,
    EyeOff,
    AlertCircle,
    CheckCircle2,
    Circle,
    X
} from 'lucide-react';
import { api } from '../services/api';
import './Login.css';

export default function Login() {
    const [role, setRole] = useState('student');
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showForgotModal, setShowForgotModal] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        try {
            const formData = new FormData(e.target);
            const email = formData.get('email');
            const password = formData.get('password');
            const name = formData.get('name');

            if (isLogin) {
                const data = await api.login(email, password);
                if (data.success) {
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('student_name', data.user.name);
                    localStorage.setItem('role', data.user.role);
                    navigate('/dashboard');
                } else {
                    setError(data.message || 'Invalid credentials');
                }
            } else {
                const data = await api.register({ name, email, password, role });
                if (data.success) {
                    const loginData = await api.login(email, password);
                    if (loginData.success) {
                        localStorage.setItem('token', loginData.token);
                        localStorage.setItem('student_name', loginData.user.name);
                        localStorage.setItem('role', loginData.user.role);
                        navigate('/dashboard');
                    }
                } else {
                    setError(data.message || 'Registration failed');
                }
            }
        } catch (err) {
            console.error('Auth error:', err);
            setError('Connection to server failed. Check backend status');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="login-container animate-fade-in">
            {/* Left Product Context & Live Preview */}
            <section className="login-preview-side">
                <div className="preview-inner">
                    <div className="preview-copy">
                        <h1>Engineering campus schedule, roadmaps, and labs in one workspace</h1>
                        <p>
                            Plan weekly skill tracks, reserve lab benches, request faculty mentorship, and check library holdings for RMKCET.
                        </p>
                    </div>

                    {/* Coded Product Moment: Authentic SkillBridge Workspace Preview */}
                    <div className="preview-window" aria-label="SkillBridge workspace preview">
                        <div className="preview-window-bar">
                            <span className="mono preview-window-title">Skill Path · Active track</span>
                            <span className="mono preview-ratio">3/4 tasks</span>
                        </div>

                        <div className="preview-roadmap-head">
                            <div>
                                <div className="mono preview-wk">Wk 01</div>
                                <div className="preview-focus">Embedded Edge Inference</div>
                            </div>
                            <span className="tag tag-accent">75% complete</span>
                        </div>

                        <div className="preview-progress-track">
                            <div className="preview-progress-fill" style={{ width: '75%' }} />
                        </div>

                        <div className="preview-task-list">
                            <div className="preview-task done">
                                <CheckCircle2 size={16} strokeWidth={1.5} />
                                <span>Benchmark ONNX model latency on test set</span>
                            </div>
                            <div className="preview-task done">
                                <CheckCircle2 size={16} strokeWidth={1.5} />
                                <span>Review sensor bus schematic with faculty guide</span>
                            </div>
                            <div className="preview-task done">
                                <CheckCircle2 size={16} strokeWidth={1.5} />
                                <span>Reserve IoT Bench 02 for Friday afternoon</span>
                            </div>
                            <div className="preview-task">
                                <Circle size={16} strokeWidth={1.5} />
                                <span>Submit week milestone notes to portfolio</span>
                            </div>
                        </div>

                        <div className="preview-footer-slot">
                            <div className="preview-slot-info">
                                <span className="status-inline">
                                    <span className="status-dot status-dot--ok" />
                                    <span>AI &amp; Robotics Lab</span>
                                </span>
                                <span className="mono preview-slot-meta">Block B · 09:00–17:00</span>
                            </div>
                            <span className="tag">Confirmed</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Right Sign-in Form */}
            <section className="login-form-side">
                <div className="login-form-wrapper card-static">
                    <div className="login-form-header">
                        <h2>{isLogin ? 'Sign in to SkillBridge' : 'Create campus account'}</h2>
                        <p>
                            {isLogin
                                ? 'Use your RMKCET student or faculty email'
                                : 'Register with your campus email'}
                        </p>
                    </div>

                    <div className="role-selector" role="group" aria-label="Account role">
                        <button
                            type="button"
                            className={`role-option ${role === 'student' ? 'active' : ''}`}
                            aria-pressed={role === 'student'}
                            onClick={() => setRole('student')}
                        >
                            <GraduationCap size={16} strokeWidth={1.5} />
                            <span>Student</span>
                        </button>
                        <button
                            type="button"
                            className={`role-option ${role === 'faculty' ? 'active' : ''}`}
                            aria-pressed={role === 'faculty'}
                            onClick={() => setRole('faculty')}
                        >
                            <Briefcase size={16} strokeWidth={1.5} />
                            <span>Faculty</span>
                        </button>
                    </div>

                    {error && (
                        <div className="alert-banner error" role="alert">
                            <AlertCircle size={16} strokeWidth={1.5} style={{ flexShrink: 0 }} />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="login-form">
                        {!isLogin && (
                            <div className="input-group">
                                <label className="input-label" htmlFor="auth-name">Full name</label>
                                <input
                                    id="auth-name"
                                    type="text"
                                    name="name"
                                    className="input-field"
                                    placeholder="Arjun Kumar"
                                    required={!isLogin}
                                    disabled={isSubmitting}
                                />
                            </div>
                        )}

                        <div className="input-group">
                            <label className="input-label" htmlFor="auth-email">Campus email</label>
                            <input
                                id="auth-email"
                                type="email"
                                name="email"
                                className="input-field"
                                placeholder={`name@rmkcet.ac.in`}
                                required
                                disabled={isSubmitting}
                                defaultValue={isLogin ? 'alice@rmkcet.ac.in' : ''}
                            />
                        </div>

                        <div className="input-group">
                            <div className="label-row">
                                <label className="input-label" htmlFor="auth-password">Password</label>
                                {isLogin && (
                                    <button
                                        type="button"
                                        className="forgot-link"
                                        onClick={() => setShowForgotModal(true)}
                                    >
                                        Forgot password
                                    </button>
                                )}
                            </div>
                            <div className="password-input-wrap">
                                <input
                                    id="auth-password"
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    className="input-field password-field"
                                    placeholder="Password"
                                    required
                                    disabled={isSubmitting}
                                    defaultValue={isLogin ? 'password123' : ''}
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary login-submit-btn"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="spinner" />
                                    <span>{isLogin ? 'Signing in' : 'Creating account'}</span>
                                </>
                            ) : (
                                <span>{isLogin ? 'Sign in' : 'Create account'}</span>
                            )}
                        </button>
                    </form>

                    <div className="login-footer">
                        <p>
                            {isLogin ? 'No account yet? ' : 'Already registered? '}
                            <button
                                type="button"
                                className="auth-switch-btn"
                                onClick={() => {
                                    setIsLogin(!isLogin);
                                    setError('');
                                }}
                            >
                                {isLogin ? 'Sign up' : 'Sign in'}
                            </button>
                        </p>
                    </div>
                </div>
            </section>

            {showForgotModal && (
                <div className="modal-backdrop" onClick={() => setShowForgotModal(false)}>
                    <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
                        <div className="flex-between" style={{ marginBottom: '12px' }}>
                            <h3 style={{ fontSize: '16px', fontWeight: 600 }}>Reset campus password</h3>
                            <button
                                type="button"
                                className="btn-icon"
                                onClick={() => setShowForgotModal(false)}
                                aria-label="Close modal"
                            >
                                <X size={16} strokeWidth={1.5} />
                            </button>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: 1.55, marginBottom: '20px' }}>
                            Password resets are handled through your department administrator. You can also use the pre-filled demo credentials on the sign-in form to preview the workspace.
                        </p>
                        <button
                            type="button"
                            className="btn btn-primary"
                            style={{ width: '100%' }}
                            onClick={() => setShowForgotModal(false)}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
