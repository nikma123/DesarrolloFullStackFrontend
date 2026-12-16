import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const SHIPPING = 10;

export default function Checkout() {
    const { cart, subtotal, clearCart } = useCart();
    const [method, setMethod] = useState('Tarjeta');
    const navigate = useNavigate();

    const pay = (e) => {
        e.preventDefault();
        window.alert('¡Tu pedido se ha realizado!');
        clearCart();
        navigate('/home');
    };

    if (cart.length === 0)
        return <p className="text-center">No hay nada por pagar. <Link to="/carrito">Ver carrito</Link></p>;

    return (
        <form className="container" onSubmit={pay}>
            <h1 className="mb-4">Finalizar compra</h1>
            <div className="row g-4">
                <section className="col-lg-7">
                    <div className="card shadow-sm border-0 p-4">
                        <h5 className="mb-3">Método de pago</h5>
                        <div className="btn-group mb-3">
                            {[['Tarjeta', 'bi-credit-card'], ['Transferencia', 'bi-bank']].map(([name, icon]) => (
                                <button type="button" key={name} onClick={() => setMethod(name)}
                                        className={`btn ${method === name ? 'btn-dark' : 'btn-outline-dark'}`}>
                                    <i className={`bi ${icon} me-2`}></i>{name}
                                </button>
                            ))}
                        </div>

                        {method === 'Tarjeta' ? (
                            <div className="row g-3">
                                <div className="col-12">
                                    <label className="form-label" htmlFor="name">Nombre en la tarjeta</label>
                                    <input id="name" className="form-control" required />
                                </div>
                                <div className="col-12">
                                    <label className="form-label" htmlFor="number">Número de tarjeta</label>
                                    <input id="number" className="form-control" placeholder="16 dígitos"
                                           inputMode="numeric" pattern="[0-9]{16}" maxLength="16" required />
                                </div>
                                <div className="col-6">
                                    <label className="form-label" htmlFor="date">Vencimiento</label>
                                    <input id="date" className="form-control" placeholder="MM/AA"
                                           pattern="(0[1-9]|1[0-2])/[0-9]{2}" maxLength="5" required />
                                </div>
                                <div className="col-6">
                                    <label className="form-label" htmlFor="cvv">CVV</label>
                                    <input id="cvv" type="password" className="form-control"
                                           inputMode="numeric" pattern="[0-9]{3}" maxLength="3" required />
                                </div>
                            </div>
                        ) : (
                            <div className="alert alert-info mb-0">
                                <strong>Cuenta de Ahorro</strong><br />
                                Banco de la Republica · CUenta de Ahorros<br />
                                Cuenta: 000-000000-00<br />
                                Titular: Relatos de Papel · NIT 000000000-0
                            </div>
                        )}
                    </div>
                </section>

                <aside className="col-lg-5">
                    <div className="card shadow-sm border-0 p-4">
                        <h5 className="mb-3">Tu pedido</h5>
                        {cart.map((item) => (
                            <div key={item.id} className="d-flex gap-3 border-bottom pb-3 mb-3">
                                <img src={item.cover} alt={item.title} width="55" className="rounded" />
                                <div className="flex-grow-1">
                                    <strong>{item.title}</strong>
                                    <div className="text-muted small">{item.author} · x{item.quantity}</div>
                                </div>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                        <div className="d-flex justify-content-between"><span>Envío</span><span>${SHIPPING.toFixed(2)}</span></div>
                        <div className="d-flex justify-content-between fw-bold fs-5 my-3">
                            <span>Total</span><span>${(subtotal + SHIPPING).toFixed(2)}</span>
                        </div>
                        <button type="submit" className="btn btn-danger btn-lg">
                            <i className="bi bi-lock me-2"></i>Pagar ahora
                        </button>
                    </div>
                </aside>
            </div>
        </form>
    );
}