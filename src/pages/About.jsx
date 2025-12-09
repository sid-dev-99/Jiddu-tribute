import React from 'react';
import Timeline from '../components/Timeline';
import '../styles/About.css';

const About = () => {
    return (
        <div className="about-page container section animate-fade-in">
            <div className="bio-section">
                <h1 className="text-center">About J. Krishnamurti</h1>
                <div className="bio-text text-serif">
                    <p>
                        Jiddu Krishnamurti (1895–1986) is regarded globally as one of the greatest thinkers and religious teachers of all time. He did not expound any philosophy or religion, but rather talked of the things that concern all of us in our everyday lives, of the problems of living in modern society with its violence and corruption, of the individual's search for security and happiness, and the need for man to free himself from his inner burdens of fear, anger, hurt, and sorrow.
                    </p>
                    <p>
                        He explained with great precision the subtle workings of the human mind, and pointed to the need for bringing to our daily life a deeply meditative and spiritual quality. Krishnamurti belonged to no religious organization, sect or country, nor did he subscribe to any school of political or ideological thought. On the contrary, he maintained that these are the very factors that divide human being from human being and bring about conflict and war.
                    </p>
                    <p>
                        For almost sixty years until his death in 1986, he traveled all over the world talking to large audiences and to individuals about the need for a radical change in mankind. He declared allegiance to no caste, nationality, or religion and was bound by no tradition.
                    </p>
                </div>
            </div>

            <div className="timeline-section">
                <h2 className="text-center">Timeline</h2>
                <Timeline />
            </div>
        </div>
    );
};

export default About;
