import React from 'react';
import './Categories.css';

const categories = [
    {
        id: 1,
        title: 'Mujer',
        image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 2,
        title: 'Hombre',
        image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1770&auto=format&fit=crop'
    },
    {
        id: 3,
        title: 'Accesorios',
        image: 'https://images.unsplash.com/photo-1511556820780-d912e42b4980?q=80&w=1887&auto=format&fit=crop'
    }
];

const Categories = () => {
    return (
        <section id="categories" className="section categories-section">
            <div className="container">
                <div className="categories-grid">
                    {categories.map(category => (
                        <div key={category.id} className="category-card">
                            <div className="category-image">
                                <img src={category.image} alt={category.title} />
                                <div className="category-overlay"></div>
                            </div>
                            <div className="category-content">
                                <h3 className="category-title">{category.title}</h3>
                                <span className="category-link">Comprar Ahora</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Categories;
