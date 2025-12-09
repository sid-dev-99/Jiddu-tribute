import React, { useState } from 'react';
import { Search } from 'lucide-react';
import quotesData from '../data/quotes.json';
import '../styles/Quotes.css';

const Quotes = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredQuotes = quotesData.filter(quote =>
        quote.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
        quote.source.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="quotes-page container section animate-fade-in">
            <h1 className="text-center">Quotes</h1>

            <div className="search-container">
                <div className="search-wrapper">
                    <Search className="search-icon" size={20} />
                    <input
                        type="text"
                        placeholder="Search quotes..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                </div>
            </div>

            <div className="quotes-grid">
                {filteredQuotes.length > 0 ? (
                    filteredQuotes.map((quote) => (
                        <div key={quote.id} className="quote-card">
                            <p className="quote-text text-serif">"{quote.text}"</p>
                            <p className="quote-source text-sans">— {quote.source}</p>
                        </div>
                    ))
                ) : (
                    <p className="text-center no-results">No quotes found matching "{searchTerm}"</p>
                )}
            </div>
        </div>
    );
};

export default Quotes;
