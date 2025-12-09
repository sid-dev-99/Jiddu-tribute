import React from 'react';
import TeachingCard from '../components/TeachingCard';
import teachingsData from '../data/teachings.json';
import '../styles/Teachings.css';

const Teachings = () => {
    return (
        <div className="teachings-page container section animate-fade-in">
            <h1 className="text-center">Core Teachings</h1>
            <p className="text-center section-intro">
                Explore the fundamental themes of Krishnamurti's talks and writings.
            </p>

            <div className="teachings-grid">
                {teachingsData.map((teaching) => (
                    <TeachingCard
                        key={teaching.id}
                        title={teaching.title}
                        description={teaching.description}
                        videoUrl={teaching.videoUrl}
                    />
                ))}
            </div>
        </div>
    );
};

export default Teachings;
