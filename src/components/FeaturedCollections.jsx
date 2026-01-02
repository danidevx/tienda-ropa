import React, { useState } from 'react';
import './FeaturedCollections.css';

const allProducts = {
    Destacados: [
        {
            id: 1,
            name: 'Vestido de Seda',
            price: '$299',
            image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1966&auto=format&fit=crop'
        },
        {
            id: 2,
            name: 'Blazer a Medida',
            price: '$189',
            image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop'
        },
        {
            id: 3,
            name: 'Suéter de Cachemira',
            price: '$149',
            image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1887&auto=format&fit=crop'
        },
        {
            id: 4,
            name: 'Pantalones Plisados',
            price: '$129',
            image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=1887&auto=format&fit=crop'
        }
    ],
    Vestidos: [
        {
            id: 5,
            name: 'Vestido de Noche Negro',
            price: '$450',
            image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1908&auto=format&fit=crop'
        },
        {
            id: 6,
            name: 'Vestido Floral Verano',
            price: '$180',
            image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1888&auto=format&fit=crop'
        },
        {
            id: 7,
            name: 'Maxi Vestido Satinado',
            price: '$220',
            image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1966&auto=format&fit=crop'
        },
        {
            id: 8,
            name: 'Vestido Cocktail Rojo',
            price: '$280',
            image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=1887&auto=format&fit=crop'
        }
    ],
    Sastrería: [
        {
            id: 9,
            name: 'Traje de Lino Beige',
            price: '$350',
            image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1887&auto=format&fit=crop'
        },
        {
            id: 10,
            name: 'Camisa Blanca Estructurada',
            price: '$110',
            image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=1925&auto=format&fit=crop'
        },
        {
            id: 11,
            name: 'Chaleco de Traje',
            price: '$95',
            image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop'
        },
        {
            id: 12,
            name: 'Pantalón de Pinzas',
            price: '$130',
            image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1887&auto=format&fit=crop'
        }
    ],
    Casual: [
        {
            id: 13,
            name: 'Camiseta Algodón Pima',
            price: '$45',
            image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop'
        },
        {
            id: 14,
            name: 'Jeans Rectos Vintage',
            price: '$120',
            image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1887&auto=format&fit=crop'
        },
        {
            id: 15,
            name: 'Chaqueta Denim',
            price: '$140',
            image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=2041&auto=format&fit=crop'
        },
        {
            id: 16,
            name: 'Jersey Oversize',
            price: '$89',
            image: 'https://images.unsplash.com/photo-1583846783214-7229a91b20ed?q=80&w=1935&auto=format&fit=crop'
        }
    ],
    Accesorios: [
        {
            id: 17,
            name: 'Bolso Minimalista Cuero',
            price: '$210',
            image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?q=80&w=1957&auto=format&fit=crop'
        },
        {
            id: 18,
            name: 'Gafas de Sol Cat-Eye',
            price: '$150',
            image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1780&auto=format&fit=crop'
        },
        {
            id: 19,
            name: 'Joyas de Oro',
            price: '$250',
            image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1887&auto=format&fit=crop'
        },
        {
            id: 20,
            name: 'Pañuelo de Seda',
            price: '$85',
            image: 'https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?q=80&w=1914&auto=format&fit=crop'
        }
    ]
};

const FeaturedCollections = ({ addToCart }) => {
    const [activeCategory, setActiveCategory] = useState('Destacados');

    return (
        <section id="new-arrivals" className="section featured-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Novedades</h2>
                    <p className="section-subtitle">Piezas curadas para el guardarropa moderno</p>
                </div>

                <div className="filter-tabs">
                    {Object.keys(allProducts).map(category => (
                        <button
                            key={category}
                            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="product-grid fade-in-grid" key={activeCategory}>
                    {allProducts[activeCategory].map(product => (
                        <div key={product.id} className="product-card">
                            <div className="product-image">
                                <img src={product.image} alt={product.name} loading="lazy" />
                                <button className="add-to-cart-overlay" onClick={addToCart}>Añadir al Carrito</button>
                            </div>
                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <span className="price">{product.price}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="view-all-container">
                    <button className="btn btn-outline">Ver Todo {activeCategory === 'Destacados' ? '' : activeCategory}</button>
                </div>
            </div>
        </section>
    );
};

export default FeaturedCollections;
