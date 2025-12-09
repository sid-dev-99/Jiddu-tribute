import React, { useState, useEffect } from 'react';
import '../styles/Awareness.css';

const Awareness = () => {
    const [isBreathing, setIsBreathing] = useState(true);
    const [text, setText] = useState("Breathe In");

    useEffect(() => {
        if (!isBreathing) return;

        const interval = setInterval(() => {
            setText(prev => prev === "Breathe In" ? "Breathe Out" : "Breathe In");
        }, 4000);

        return () => clearInterval(interval);
    }, [isBreathing]);

    return (
        <div className="awareness-container">
            <div className="awareness-circle">
                <div className={`circle-inner ${text === "Breathe In" ? "expand" : "contract"}`}></div>
                <span className="awareness-text">{text}</span>
            </div>
            <p className="awareness-caption text-serif">
                "To understand the immeasurable, the mind must be extraordinarily quiet, still."
            </p>
        </div>
    );
};

export default Awareness;
