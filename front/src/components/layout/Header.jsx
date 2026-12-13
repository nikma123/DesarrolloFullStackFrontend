import { Link, NavLink } from 'react-router-dom';
import {useCart} from "../../context/CartContext.jsx";
import '../../styles/Header.css'

export default function Header() {
    const { cartCount } = useCart();
    return (
        <header className="header">
            <Link to="/home" className="logo">
                <span className="logo-box">X</span> LOGO
            </Link>

            <div className="search">
                <input type="search" placeholder="Buscador" aria-label="Buscar libros" />
                <span aria-hidden="true">🔍</span>
            </div>

            <nav className="nav">
                <NavLink to="/home">Catálogo</NavLink>
                <NavLink to="/biblioteca">Biblioteca</NavLink>
                <NavLink to="/pedidos">Mis Pedidos</NavLink>
                <NavLink to="/checkout">Carrito ({cartCount})</NavLink>
                <NavLink to="/perfil">Cuenta</NavLink>
            </nav>

            <Link to="/login" className="avatar" aria-label="Iniciar sesión">👤</Link>
        </header>
    );
}