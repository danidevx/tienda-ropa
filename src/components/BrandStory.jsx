import React from 'react';
import './BrandStory.css';

const BrandStory = () => {
    return (
        <section id="story" className="section story-section">
            <div className="container story-container">
                <div className="story-content">
                    <span className="story-label">Nuestra Filosofía</span>
                    <h2 className="story-title">Creando Elegancia Atemporal</h2>
                    <p className="story-text">
                        Creemos que el verdadero estilo trasciende las tendencias. Nuestro compromiso con prácticas sostenibles y la artesanía garantiza que cada pieza cuente una historia de calidad y dedicación.
                    </p>
                    <p className="story-text">
                        Obtenidos de los mejores materiales de todo el mundo, nuestra colección representa la armonía entre el diseño moderno y las técnicas tradicionales.
                    </p>
                    <button className="btn btn-outline">Nuestra Historia</button>
                </div>
                <div className="story-image">
                    <img
                        src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070&auto=format&fit=crop"
                        alt="Atelier"
                    />
                </div>
            </div>
        </section>
    );
};

export default BrandStory;
