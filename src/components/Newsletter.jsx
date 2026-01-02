import React from 'react';
import './Newsletter.css';

const Newsletter = () => {
    return (
        <section id="newsletter" className="section newsletter-section">
            <div className="container newsletter-container">
                <h2 className="newsletter-title">Únete a la Lista</h2>
                <p className="newsletter-desc">Regístrate para acceso exclusivo a nuevos lanzamientos y ofertas.</p>

                <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                    <input
                        type="email"
                        placeholder="Tu correo electrónico"
                        className="newsletter-input"
                    />
                    <button type="submit" className="btn btn-primary newsletter-btn">Suscribirse</button>
                </form>
            </div>
        </section>
    );
};

export default Newsletter;
