import { Link } from 'react-router-dom';
import './FeatureCard.css';

export default function FeatureCard({ icon, title, description, link }) {
    const IconComponent = icon;
    return (
        <Link to={link} className="card feature-card">
            <div className="icon-wrapper">
                {IconComponent && <IconComponent size={18} strokeWidth={1.5} className="feature-icon" />}
            </div>
            <h3 className="feature-title">{title}</h3>
            <p className="feature-desc">{description}</p>
        </Link>
    );
}
