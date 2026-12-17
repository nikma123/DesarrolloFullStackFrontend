import { Link } from 'react-router-dom';
import OrderList from '../components/profile/OrderList';
import ProfileHero from '../components/profile/ProfileHero';
import UserCard from '../components/profile/UserCard';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../hooks/useOrders';
import { perfilDemo } from '../data/perfilDemo';
import '../styles/Profile.css';

// /perfil está protegida por AuthGuard en App.jsx: aquí siempre hay user.
export default function Profile() {
    const { user, logout } = useAuth();
    const orders = useOrders(5);

    return (
        <div className="profile">
            <div className="container">
                <nav className="profile-breadcrumb" aria-label="Ruta de navegación">
                    <ol>
                        <li><Link to="/home">Inicio</Link></li>
                        <li aria-current="page">Mi cuenta</li>
                    </ol>
                </nav>

                {/* Al cerrar sesión, AuthGuard redirige a /login */}
                <ProfileHero name={perfilDemo.name} onLogout={logout} />

                <div className="row g-3">
                    <div className="col-lg-4">
                        <UserCard user={{ ...perfilDemo, email: user.email }} demo />
                    </div>
                    <section className="col-lg-8" aria-labelledby="profile-orders-title">
                        <div className="profile-section-head">
                            <h2 id="profile-orders-title">Últimos pedidos</h2>
                            <p>Tus cinco compras más recientes</p>
                        </div>
                        <OrderList orders={orders} />
                    </section>
                </div>
            </div>
        </div>
    );
}
