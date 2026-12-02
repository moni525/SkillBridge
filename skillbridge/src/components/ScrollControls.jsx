import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import './ScrollControls.css';

export default function ScrollControls() {
    const { pathname } = useLocation();
    const [progress, setProgress] = useState(0);
    const [showBackToTop, setShowBackToTop] = useState(false);

    // Reset scroll position when navigating between routes
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [pathname]);

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

            if (docHeight > 0) {
                setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
            } else {
                setProgress(0);
            }

            setShowBackToTop(scrollTop > 220);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, [pathname]);

    if (pathname === '/') return null;

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            <div className="scroll-progress-track" aria-hidden="true">
                <div
                    className="scroll-progress-bar"
                    style={{ width: `${progress}%`, opacity: progress > 1 ? 1 : 0 }}
                />
            </div>

            <button
                type="button"
                className={`scroll-top-btn ${showBackToTop ? 'visible' : ''}`}
                onClick={scrollToTop}
                aria-label="Scroll back to top"
                title="Back to top"
            >
                <ArrowUp size={18} />
            </button>
        </>
    );
}
