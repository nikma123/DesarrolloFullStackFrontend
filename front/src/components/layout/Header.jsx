import {Link, NavLink, useLocation, useNavigate, useSearchParams} from 'react-router-dom';
import {useCart} from "../../context/CartContext.jsx";
import '../../styles/Header.css'

export default function Header() {
    const {cartCount} = useCart();
    const [params] = useSearchParams();
    const {pathname} = useLocation();
    const navigate = useNavigate();
    const query = pathname === '/home' ? params.get('libro') || '' : '';

    function searchByTitle(event) {
        const value = event.target.value;
        // Se concatena el texto con Home mediante la URL: por ejemplo, /home?libro=ceniza.
        const search = value ? new URLSearchParams({libro: value}).toString() : '';
        // En el catálogo se remplaza la URL para que cada tecla no cree una entrada en el historial y permita volver atras sin que se borre el filtro.
        navigate({pathname: '/home', search}, {replace: pathname === '/home'});
    }

    return (
        <header className="header navbar navbar-expand-lg navbar-dark sticky-top px-4">
            <Link to="/home" className="navbar-brand fw-bold">📚 Relatos de Papel</Link>
            <input type="search" className="form-control rounded-pill search" aria-label="Buscar por título"
                   placeholder="Buscar por título" value={query} onChange={searchByTitle} />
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