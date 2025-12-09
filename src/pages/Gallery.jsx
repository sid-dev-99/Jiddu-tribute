import React from 'react';
import gallery1 from '../assets/gallery1.png';
import gallery2 from '../assets/gallery2.png';
import gallery3 from '../assets/gallery3.png';
import gallery4 from '../assets/gallery4.png';
import gallery5 from '../assets/gallery5.png';
import gallery6 from '../assets/gallery6.png';

import '../styles/Gallery.css';

const Gallery = () => {
    // Repeating images to simulate a larger gallery
    const images = [
        { id: 1, src: gallery1, alt: "Krishnamurti giving a talk" },
        { id: 2, src: gallery2, alt: "Krishnamurti walking in nature" },
        { id: 3, src: gallery3, alt: "Krishnamurti portrait" },
        { id: 4, src: gallery4, alt: "Krishnamurti close up portrait" },
        { id: 5, src: gallery5, alt: "Krishnamurti discussion group" },
        { id: 6, src: gallery6, alt: "Rishi Valley nature" },
    ];

    return (
        <div className="gallery-page container section animate-fade-in">
            <h1 className="text-center">Photo Gallery</h1>
            <p className="text-center section-intro">
                Glimpses into the life of J. Krishnamurti.
            </p>

            <div className="gallery-grid">
                {images.map((image) => (
                    <div key={image.id} className="gallery-item">
                        <img src={image.src} alt={image.alt} loading="lazy" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Gallery;
