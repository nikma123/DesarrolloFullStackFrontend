import {Link, useNavigate} from "react-router-dom";
import { useCart } from '../context/CartContext';
import '../styles/Cart.css';
import CartItem from '../components/layout/CartItem.jsx';
import { useAuth } from '../context/AuthContext';
const SHIPPING = 5;


export default function Cart() {
    const { cart, cartCount, subtotal, clearCart  } = useCart();
    const navigate = useNavigate();
    const { user } = useAuth();
    const pay = () => navigate(user ? '/checkout' : '/login');

    if (cart.length === 0)
        return (
            <div className="empty text-center card-anim">
                <i className="bi bi-cart-x"></i>
                <h2>Tu carrito está vacío</h2>
                <p className="text-muted">Descubre tu próxima lectura.</p>
                <Link to="/home" className="btn btn-dark">Ir al catálogo</Link>
            </div>
        );

    return (
        <div className="container">
            <h1 className="mb-4">Carrito de compra</h1>
            <div className="row g-4">
                <section className="col-lg-8">
                    <div className="d-flex justify-content-between mb-2">
                        <h5>Artículos ({cartCount})</h5>
                        <button className="btn btn-link text-dark p-0" onClick={clearCart}>Eliminar todo</button>
                    </div>

                    {cart.map((item) => (
                        <CartItem key={item.id} item={item} />
                    ))}
                </section>

                <aside className="col-lg-4">
                    <div className="card p-3">
                        <h5>Resumen del pedido</h5>
                        <div className="d-flex justify-content-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                        <div className="d-flex justify-content-between"><span>Envío</span><span>${SHIPPING.toFixed(2)}</span></div>
                        <hr />
                        <div className="d-flex justify-content-between fw-bold fs-5">
                            <span>Total</span><span>${(subtotal + SHIPPING).toFixed(2)}</span>
                        </div>
                        <button className="btn btn-danger mt-3" onClick={pay}>Pagar</button>
                    </div>
                </aside>
            </div>
        </div>
    );
}
