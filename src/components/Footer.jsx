import React from 'react';
import { Heart } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <p className="footer-text">
                    Made by Siddharth with <Heart size={16} fill="black" className="heart-icon" />
                </p>
                <p className="copyright">
                    &copy; {new Date().getFullYear()} J. Krishnamurti Tribute
                </p>
            </div>
        </footer>
    );
};

export default Footer;
