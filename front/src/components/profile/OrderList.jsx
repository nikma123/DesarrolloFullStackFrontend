import { Link } from 'react-router-dom';
import OrderCard from './OrderCard';

export default function OrderList({ orders }) {
    if (orders.length === 0)
        return (
            <div className="profile-card profile-empty">
                <i className="bi bi-journal-bookmark" aria-hidden="true"></i>
                <h3>Tu estante aún está en blanco</h3>
                <p>Cuando hagas tu primera compra, la verás aquí.</p>
                <Link to="/home" className="profile-btn profile-btn-green">Explorar el catálogo</Link>
            </div>
        );

    return (
        <ul className="profile-orders">
            {orders.map((order) => (
                <li key={order.id}>
                    <OrderCard order={order} />
                </li>
            ))}
        </ul>
    );
}
