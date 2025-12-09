import React from 'react';
import timelineData from '../data/timeline.json';
import '../styles/Timeline.css';

const Timeline = () => {
    return (
        <div className="timeline">
            {timelineData.map((item, index) => (
                <div key={index} className="timeline-item">
                    <div className="timeline-year">{item.year}</div>
                    <div className="timeline-content">
                        <p>{item.event}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Timeline;
