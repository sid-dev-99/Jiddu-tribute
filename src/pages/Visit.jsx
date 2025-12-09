import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import centresData from '../data/centres.json';
import '../styles/Visit.css';

const Visit = () => {
    return (
        <div className="visit-page container section animate-fade-in">
            <h1 className="text-center">Visit Centres</h1>
            <p className="text-center section-intro">
                Schools and retreat centres founded by Krishnamurti around the world.
            </p>

            <div className="centres-grid">
                {centresData.map((centre) => (
                    <div key={centre.id} className="centre-card">
                        <h2 className="centre-name">{centre.name}</h2>
                        <div className="centre-location">
                            <MapPin size={16} />
                            <span>{centre.location}</span>
                        </div>
                        <p className="centre-desc">{centre.description}</p>
                        <a
                            href={centre.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="centre-link"
                        >
                            <span>Visit Website</span>
                            <ExternalLink size={16} />
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Visit;
