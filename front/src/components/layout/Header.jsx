import React from 'react';
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import styles from '../../styles/modules/Header.module.css';
import { rutas } from '../../utils/const.js';


export default function Header({ sesion = false }) {
    const { cartCount } = useCart();
    const { pathname, hash } = useLocation();
    const [params] = useSearchParams();
    const navigate = useNavigate();
    const enCatalogo = pathname === '/home';
    const query = enCatalogo ? params.get('libro') ?? '' : '';

    function searchByTitle(event) {
        const value = event.target.value;
        const filtros = new URLSearchParams(enCatalogo ? params : '');

        if (value) filtros.set('libro', value);
        else filtros.delete('libro');

        navigate(
            { pathname: '/home', search: filtros.toString() },
            { replace: enCatalogo }
        );
    }

    return (
        <header className={styles.barra}>
            <div className={styles.fila}>
                <Link to="/" className={styles.marca}>Relatos de Papel</Link>

                <nav className={styles.menu} aria-label="Principal">
                    {rutas.map(([ruta, texto]) => (
                        <Link key={ruta} to={ruta}
                              aria-current={ruta === pathname + hash ? (hash ? 'location' : 'page') : undefined}>
                            {texto}
                        </Link>
                    ))}
                </nav>

                <input type="search" className={styles.buscador}
                       aria-label="Buscar por título" placeholder="Buscar por título"
                       value={query} onChange={searchByTitle} />

                <div className={styles.acciones}>
                    <NavLink to="/carrito" className={styles.carrito}
                             aria-label={cartCount > 0 ? `Carrito (${cartCount})` : 'Carrito'}>
                        {cartCount > 0 && (
                            <span key={cartCount} className={styles.contador}>{cartCount}</span>
                        )}
                    </NavLink>
                    <NavLink to={sesion ? '/perfil' : '/login'} className={styles.cuenta}
                             aria-label={sesion ? 'Mi perfil' : 'Iniciar sesión'} />
                </div>
            </div>
        </header>
    );
}