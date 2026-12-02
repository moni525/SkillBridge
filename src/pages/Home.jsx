import { Link } from 'react-router-dom';
import { Calendar, Code, Users } from 'lucide-react';
import FeatureCard from '../components/FeatureCard';
import './Home.css';

export default function Home() {
    return (
        <div className="home-container">
            <section className="hero-section container animate-fade-in">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Engineering campus planning, mentoring, and labs in one place
                    </h1>
                    <p className="hero-subtitle">
                        SkillBridge connects RMKCET students and faculty across events, project roadmaps, lab bookings, and library resources.
                    </p>

                    <div className="hero-cta">
                        <Link to="/dashboard" className="btn btn-primary btn-lg">
                            Open workspace
                        </Link>
                        <a href="#features" className="btn btn-secondary btn-lg">
                            Explore modules
                        </a>
                    </div>
                </div>
            </section>

            <section id="features" className="features-section container">
                <div className="section-header">
                    <h2>Core modules</h2>
                </div>

                <div className="grid-3">
                    <FeatureCard
                        icon={Calendar}
                        title="Events hub"
                        description="Track upcoming hackathons, technical workshops, and department sessions"
                        link="/events"
                    />
                    <FeatureCard
                        icon={Users}
                        title="Mentor matching"
                        description="Filter faculty guides, researchers, and senior student mentors by domain"
                        link="/mentors"
                    />
                    <FeatureCard
                        icon={Code}
                        title="Project planner"
                        description="Structure weekly project milestones, lab requirements, and skill paths"
                        link="/planner"
                    />
                </div>
            </section>
        </div>
    );
}
