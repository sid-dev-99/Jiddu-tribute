import React from 'react';
import '../styles/Videos.css';

const Videos = () => {
    return (
        <div className="videos-page container section animate-fade-in">
            <h1 className="text-center">Videos & Talks</h1>
            <p className="text-center section-intro">
                Watch full talks and discussions from the official archives.
            </p>

            <div className="video-container">
                <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/Zt1yM_X2q7E"
                    title="J. Krishnamurti - The Real Revolution"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>

            <div className="text-center" style={{ marginTop: 'var(--spacing-md)' }}>
                <a
                    href="https://www.youtube.com/c/KFoundation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                >
                    Visit Official YouTube Channel
                </a>
            </div>
        </div>
    );
};

export default Videos;
