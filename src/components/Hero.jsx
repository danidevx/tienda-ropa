import React, { useState, useEffect } from 'react';
import './Hero.css';

const heroImages = [
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=2074&auto=format&fit=crop"
];

const Hero = () => {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % heroImages.length);
        }, 5000); // Change every 5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <section id="hero" className="hero-section">
            <div className="hero-background-slider">
                {heroImages.map((img, index) => (
                    <div
                        key={index}
                        className={`hero-slide ${index === currentImage ? 'active' : ''}`}
                        style={{ backgroundImage: `url(${img})` }}
                    >
                        <div className="overlay"></div>
                    </div>
                ))}
            </div>

            <div className="container hero-content">
                <span className="subtitle">Primavera / Verano 2025</span>
                <h2 className="title">Elegancia en <br />Cada Detalle</h2>
                <p className="description">
                    Descubre la nueva colección definida por siluetas atemporales y materiales premium.
                </p>
                <button className="btn btn-primary hero-btn">
                    Explorar Colección
                </button>

                <div className="hero-indicators">
                    {heroImages.map((_, index) => (
                        <button
                            key={index}
                            className={`indicator ${index === currentImage ? 'active' : ''}`}
                            onClick={() => setCurrentImage(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;
