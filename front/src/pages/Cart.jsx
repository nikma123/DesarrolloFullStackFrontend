import {Link, useNavigate} from "react-router-dom";
import { useCart } from '../context/CartContext';
import '../styles/Cart.css';

const SHIPPING = 5;

export default function Cart() {
    const { cart, cartCount, subtotal, changeQuantity, removeFromCart, clearCart } = useCart();
    const navigate = useNavigate();
    const isLoggedIn = true; // TEMPORAL: luego vendrá del AuthContext

    const pay = () => navigate(isLoggedIn ? '/checkout' : '/login');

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
                        <article key={item.id} className="card card-anim flex-row align-items-center gap-3 p-3 mb-3">
                            <img src={item.cover} alt={item.title} width="70" className="rounded" />
                            <div className="flex-grow-1">
                                <strong>{item.title}</strong>
                                <div className="text-muted">{item.author}</div>
                                <div className="btn-group btn-group-sm mt-2">
                                    <button className="btn btn-outline-dark" onClick={() => changeQuantity(item.id, -1)}>-</button>
                                    <span className="btn border-dark">{item.quantity}</span>
                                    <button className="btn btn-outline-dark" onClick={() => changeQuantity(item.id, 1)}>+</button>
                                </div>
                            </div>
                            <div className="text-end">
                                <button className="btn" onClick={() => removeFromCart(item.id)} aria-label="Eliminar">
                                    <i className="bi bi-trash text-danger fs-5"></i>
                                </button>
                                <div className="fw-bold">${(item.price * item.quantity).toFixed(2)}</div>
                            </div>
                        </article>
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
