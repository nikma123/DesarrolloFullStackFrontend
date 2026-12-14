import { Link, NavLink } from 'react-router-dom';
import {useCart} from "../../context/CartContext.jsx";
import '../../styles/Header.css'

export default function Header() {
    const { cartCount } = useCart();
    return (
        <header className="header navbar navbar-expand-lg navbar-dark sticky-top px-4">
            <Link to="/home" className="navbar-brand fw-bold">📚 Relatos de Papel</Link>
            <input type="search" className="form-control rounded-pill search" placeholder="Buscar libros" />
            <nav className="navbar-nav flex-row flex-wrap gap-3 ms-auto">
                <NavLink className="nav-link" to="/home">Catálogo</NavLink>
                {/* <NavLink className="nav-link" to="/biblioteca">Biblioteca</NavLink> */}
                {/* <NavLink className="nav-link" to="/pedidos">Mis Pedidos</NavLink> */}
                <NavLink className="nav-link" to="/carrito" aria-label="Carrito">
                    <i className="bi bi-cart3 fs-5"></i>{' '}
                    {cartCount > 0 && <span key={cartCount} className="badge bg-warning text-dark pop">{cartCount}</span>}
                </NavLink>
                <Link className="nav-link" to="/login" aria-label="Iniciar sesión">
                    <i className="bi bi-person-circle fs-5"></i>
                </Link>
            </nav>
        </header>
    );
}