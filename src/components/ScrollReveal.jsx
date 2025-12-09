import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import '../styles/ScrollReveal.css';

const ScrollReveal = ({ children, className = '', delay = 0 }) => {
    const [ref, isVisible] = useScrollAnimation();

    return (
        <div
            ref={ref}
            className={`scroll-reveal ${isVisible ? 'is-visible' : ''} ${className}`}
            style={{ transitionDelay: `${delay}s` }}
        >
            {children}
        </div>
    );
};

export default ScrollReveal;
