import React from 'react';
import { PlayCircle } from 'lucide-react';
import '../styles/TeachingCard.css';

const TeachingCard = ({ title, description, videoUrl }) => {
    return (
        <div className="teaching-card">
            <h3 className="teaching-title">{title}</h3>
            <p className="teaching-desc">{description}</p>
            <a
                href={videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="teaching-link"
            >
                <PlayCircle size={20} />
                <span>Watch Video</span>
            </a>
        </div>
    );
};

export default TeachingCard;
