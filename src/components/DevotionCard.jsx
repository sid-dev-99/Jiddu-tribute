import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import '../styles/DevotionCard.css';

const DevotionCard = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 3000); // Show after 3 seconds

        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <div className="devotion-card animate-fade-in">
            <button className="close-btn" onClick={() => setIsVisible(false)}>
                <X size={16} />
            </button>
            <div className="devotion-content">
                <p className="devotion-text text-serif">
                    "This digital space was not built in haste, but with patient attention and care—much like the inquiry into truth itself. It is an offering of devotion."
                </p>
                <p className="devotion-signature">— A Tribute</p>
            </div>
        </div>
    );
};

export default DevotionCard;
