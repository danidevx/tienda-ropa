import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col brand-col">
                        <h3 className="footer-logo">MODA</h3>
                        <p className="footer-mission">
                            Redefiniendo el lujo para el individuo moderno a través de la calidad, el minimalismo y el diseño atemporal.
                        </p>
                    </div>

                    <div className="footer-col">
                        <h4>Tienda</h4>
                        <ul>
                            <li><a href="#">Novedades</a></li>
                            <li><a href="#">Mujer</a></li>
                            <li><a href="#">Hombre</a></li>
                            <li><a href="#">Accesorios</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Compañía</h4>
                        <ul>
                            <li><a href="#">Nuestra Historia</a></li>
                            <li><a href="#">Carreras</a></li>
                            <li><a href="#">Sostenibilidad</a></li>
                            <li><a href="#">Términos y Condiciones</a></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Soporte</h4>
                        <ul>
                            <li><a href="#">Contáctanos</a></li>
                            <li><a href="#">Envíos y Devoluciones</a></li>
                            <li><a href="#">Guía de Tallas</a></li>
                            <li><a href="#">FAQ</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="social-links">
                        <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                        <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                        <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                    </div>
                    <p className="copyright">&copy; {new Date().getFullYear()} MODA Store. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
