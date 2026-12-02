import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Menu, X, User, LogOut } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const isAuthPage = location.pathname === '/';
    const isLoggedIn = !!localStorage.getItem('token');

    const navLinks = [
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Events', path: '/events' },
        { name: 'Mentors', path: '/mentors' },
        { name: 'Planner', path: '/planner' },
        { name: 'Resources', path: '/resources' },
        { name: 'Skill Path', path: '/skill-path' },
        { name: 'Portfolio', path: '/portfolio' },
        { name: 'Library', path: '/library' }
    ];

    const isActive = (path) => location.pathname === path;

    const handleAuthAction = () => {
        if (isLoggedIn) {
            localStorage.removeItem('token');
            localStorage.removeItem('student_name');
            localStorage.removeItem('role');
            navigate('/');
        } else {
            navigate('/');
        }
    };

    return (
        <nav className={`navbar ${isAuthPage ? 'navbar--auth' : ''}`}>
            <div className="container nav-container">
                <Link to={isLoggedIn && !isAuthPage ? '/dashboard' : '/'} className="nav-logo">
                    <span className="logo-mark" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M2 11.5V6.5C2 4.567 3.567 3 5.5 3H10.5C12.433 3 14 4.567 14 6.5V11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                            <path d="M2 8.5H14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                            <path d="M5.5 8.5V13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                            <path d="M10.5 8.5V13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                    </span>
                    <span className="logo-text">SkillBridge</span>
                </Link>

                {!isAuthPage && isLoggedIn && (
                    <div className="nav-links desktop-only">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                )}

                <div className="nav-actions">
                    <button onClick={toggleTheme} className="btn-icon" aria-label="Toggle theme">
                        {theme === 'dark' ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
                    </button>

                    {!isAuthPage && (
                        <button className="btn btn-secondary nav-auth-btn desktop-only" onClick={handleAuthAction}>
                            {isLoggedIn ? <LogOut size={16} strokeWidth={1.5} /> : <User size={16} strokeWidth={1.5} />}
                            <span>{isLoggedIn ? 'Logout' : 'Login'}</span>
                        </button>
                    )}

                    {!isAuthPage && isLoggedIn && (
                        <button
                            className="btn-icon mobile-only"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Toggle navigation menu"
                        >
                            {isMenuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
                        </button>
                    )}
                </div>
            </div>

            {!isAuthPage && isLoggedIn && isMenuOpen && (
                <div className="mobile-menu animate-fade-in">
                    <div className="mobile-links-grid">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`mobile-link ${isActive(link.path) ? 'active' : ''}`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                    <button
                        className="btn btn-secondary mobile-login-btn"
                        onClick={() => { handleAuthAction(); setIsMenuOpen(false); }}
                    >
                        <LogOut size={16} strokeWidth={1.5} />
                        <span>Logout</span>
                    </button>
                </div>
            )}
        </nav>
    );
}
