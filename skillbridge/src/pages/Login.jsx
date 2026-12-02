import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    GraduationCap,
    Briefcase,
    Sparkles,
    Eye,
    EyeOff,
    Compass,
    Users,
    FlaskConical,
    AlertCircle,
    X,
    ArrowRight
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
            const name = formData.get('name'); // Only for register

            if (isLogin) {
                const data = await api.login(email, password);
                if (data.success) {
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('student_name', data.user.name);
                    localStorage.setItem('role', data.user.role);
                    navigate('/dashboard');
                } else {
                    setError(data.message || 'Login failed');
                }
            } else {
                const data = await api.register({ name, email, password, role });
                if (data.success) {
                    // Auto login after register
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
            setError('Connection to server failed. Is Flask running?');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="login-container animate-fade-in">
            {/* Left Showcase Panel */}
            <section className="login-illustration-side">
                <div className="illustration-glow illustration-glow--teal" />
                <div className="illustration-glow illustration-glow--purple" />
                <div className="illustration-grid-overlay" />

                <div className="illustration-content">
                    <div className="illustration-badge">
                        <Sparkles size={14} />
                        <span>Campus Intelligence OS</span>
                    </div>

                    <div className="mascot-stage">
                        <div className="mascot-ring" />
                        <img
                            src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Smilies/Robot.png"
                            alt="SkillBridge AI Assistant"
                            className="login-cartoon floating-animation"
                        />
                    </div>

                    <div className="illustration-text">
                        <h2>
                            Your Campus Journey, <span className="gradient-text">Intelligently Unified.</span>
                        </h2>
                        <p>
                            AI-powered skill roadmaps, faculty &amp; peer mentoring, smart lab reservations, and project planning in one streamlined workspace.
                        </p>
                    </div>

                    <div className="illustration-highlights">
                        <div className="highlight-pill">
                            <Compass size={15} />
                            <span>AI Skill Paths</span>
                        </div>
                        <div className="highlight-pill">
                            <Users size={15} />
                            <span>Mentor Network</span>
                        </div>
                        <div className="highlight-pill">
                            <FlaskConical size={15} />
                            <span>Smart Labs</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Right Auth Form Panel */}
            <section className="login-form-side">
                <div className="login-form-wrapper card-static">
                    <div className="login-form-header">
                        <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
                        <p>
                            {isLogin
                                ? 'Sign in to access your SkillBridge workspace'
                                : 'Join your engineering campus platform'}
                        </p>
                    </div>

                    <div className="role-selector" role="group" aria-label="Account role">
                        <button
                            type="button"
                            className={`role-option ${role === 'student' ? 'active' : ''}`}
                            aria-pressed={role === 'student'}
                            onClick={() => setRole('student')}
                        >
                            <GraduationCap size={17} />
                            <span>Student</span>
                        </button>
                        <button
                            type="button"
                            className={`role-option ${role === 'faculty' ? 'active' : ''}`}
                            aria-pressed={role === 'faculty'}
                            onClick={() => setRole('faculty')}
                        >
                            <Briefcase size={17} />
                            <span>Faculty</span>
                        </button>
                    </div>

                    {error && (
                        <div className="alert-banner error" role="alert">
                            <AlertCircle size={17} style={{ flexShrink: 0 }} />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="login-form">
                        {!isLogin && (
                            <div className="input-group">
                                <label className="input-label" htmlFor="auth-name">Full Name</label>
                                <input
                                    id="auth-name"
                                    type="text"
                                    name="name"
                                    className="input-field"
                                    placeholder="Enter your full name"
                                    required={!isLogin}
                                    disabled={isSubmitting}
                                />
                            </div>
                        )}

                        <div className="input-group">
                            <label className="input-label" htmlFor="auth-email">Campus Email</label>
                            <input
                                id="auth-email"
                                type="email"
                                name="email"
                                className="input-field"
                                placeholder={`Enter ${role} email`}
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
                                        Forgot password?
                                    </button>
                                )}
                            </div>
                            <div className="password-input-wrap">
                                <input
                                    id="auth-password"
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    className="input-field password-field"
                                    placeholder="Enter your password"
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
                                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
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
                                    <span>{isLogin ? 'Signing In...' : 'Creating Account...'}</span>
                                </>
                            ) : (
                                <>
                                    <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                                    <ArrowRight size={17} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="login-footer">
                        <p>
                            {isLogin ? "Don't have an account? " : 'Already have an account? '}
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

            {/* Forgot Password Info Modal */}
            {showForgotModal && (
                <div className="modal-backdrop" onClick={() => setShowForgotModal(false)}>
                    <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
                        <div className="flex-between" style={{ marginBottom: '1rem' }}>
                            <h3 style={{ fontSize: '1.15rem' }}>Reset Campus Password</h3>
                            <button
                                type="button"
                                className="btn-icon"
                                onClick={() => setShowForgotModal(false)}
                                aria-label="Close modal"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                            Password resets are managed through your campus IT desk. Please contact your department administrator or use the pre-filled demo credentials on the login screen to preview the platform.
                        </p>
                        <button
                            type="button"
                            className="btn btn-primary"
                            style={{ width: '100%' }}
                            onClick={() => setShowForgotModal(false)}
                        >
                            Got it
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
