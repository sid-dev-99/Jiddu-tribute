import React, { useState, useEffect } from 'react';
import quotes from '../data/quotes.json';
import '../styles/DailyReflection.css';

const DailyReflection = () => {
    const [quote, setQuote] = useState(null);

    useEffect(() => {
        // Simple random quote for now
        const randomIndex = Math.floor(Math.random() * quotes.length);
        setQuote(quotes[randomIndex]);
    }, []);

    if (!quote) return null;

    return (
        <div className="daily-reflection text-center">
            <h3 className="reflection-title">Daily Reflection</h3>
            <blockquote className="reflection-quote text-serif">
                "{quote.text}"
            </blockquote>
            <cite className="reflection-source text-sans">— {quote.source}</cite>
        </div>
    );
};

export default DailyReflection;
