import React from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import booksData from '../data/books.json';
import '../styles/Books.css';

const Books = () => {
    return (
        <div className="books-page container section animate-fade-in">
            <h1 className="text-center">Books</h1>
            <p className="text-center section-intro">
                Essential reading to understand the depth of Krishnamurti's teachings.
            </p>

            <div className="books-list">
                {booksData.map((book) => (
                    <div key={book.id} className="book-item">
                        <div className="book-icon">
                            <BookOpen size={40} strokeWidth={1} />
                        </div>
                        <div className="book-content">
                            <h2 className="book-title">{book.title}</h2>
                            <span className="book-year">{book.year}</span>
                            <p className="book-desc">{book.description}</p>
                            <a
                                href={book.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="book-link"
                            >
                                <span>View Book</span>
                                <ExternalLink size={16} />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Books;
