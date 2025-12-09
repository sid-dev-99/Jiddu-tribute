import React from 'react';
import { Link } from 'react-router-dom';
import DailyReflection from '../components/DailyReflection';
import Awareness from '../components/Awareness';
import ScrollReveal from '../components/ScrollReveal';
import heroImage from '../assets/hero.png';
import '../styles/Home.css';

const Home = () => {
    return (
        <div className="home-page">
            <section className="hero-section">
                <ScrollReveal>
                    <div className="hero-content text-center">
                        <div className="hero-image-wrapper">
                            <img src={heroImage} alt="J. Krishnamurti" className="hero-image" />
                        </div>
                        <h1 className="hero-title">J. Krishnamurti</h1>
                        <p className="hero-tagline text-serif">"Truth is a pathless land"</p>
                    </div>
                </ScrollReveal>
            </section>

            <section className="section container">
                <ScrollReveal delay={0.2}>
                    <DailyReflection />
                </ScrollReveal>
            </section>

            <section className="section container">
                <ScrollReveal delay={0.2}>
                    <div className="home-content-grid">
                        <div className="home-text-block">
                            <h2 className="text-center">Who is J. Krishnamurti?</h2>
                            <p className="text-serif text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
                                Jiddu Krishnamurti was a philosopher, speaker and writer. In his early life, he was groomed to be the new World Teacher, but later rejected this mantle and withdrew from the Theosophical organization behind it. His interests included psychological revolution, the nature of mind, meditation, inquiry, human relationships, and bringing about radical change in society.
                            </p>
                            <div className="text-center" style={{ marginTop: 'var(--spacing-md)' }}>
                                <Link to="/about" className="btn">Read Biography</Link>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            <section className="section container">
                <ScrollReveal delay={0.2}>
                    <h2 className="text-center">Practice Awareness</h2>
                    <Awareness />
                </ScrollReveal>
            </section>
        </div>
    );
};

export default Home;

