import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { libros } from '../data/libros';
import '../styles/Checkout.css';

const SHIPPING = 5;

export default function Checkout() {
    const { cart, cartCount, subtotal, addToCart, changeQuantity, removeFromCart, clearCart } = useCart();
    const [method, setMethod] = useState('Tarjeta');
    const navigate = useNavigate();

    const pay = () => {
        window.alert('¡Tu pedido se ha realizado!');
        clearCart();
        navigate('/home');
    };

    if (cart.length === 0)
        return (
            <div>
                <p>Tu carrito está vacío.</p>
                {/* Botón temporal para probar */}
                <button onClick={() => addToCart(libros[0])}>Agregar libro de prueba</button>
            </div>
        );

    return (
        <>
            <div className="banner">CARRITO Y PAGO | ROL: USUARIO (CLIENTE)</div>
            <div className="checkout">
                <section className="box">
                    <div className="title">
                        <h2>Lista de Libros</h2>
                        <span>{cartCount} ARTÍCULOS</span>
                    </div>
                    <div className="row head">
                        <span>PORTADA</span><span>TÍTULO</span><span>CANTIDAD</span>
                        <span>SUBTOTAL</span><span>ACCIÓN</span>
                    </div>
                    {cart.map((item) => (
                        <article key={item.id} className="row">
                            <img src={item.cover} alt={item.title} />
                            <div>
                                <strong>{item.title}</strong>
                                <p>Autor: {item.author} | ISBN: {item.isbn}</p>
                                <p>Precio unit.: ${item.price.toFixed(2)}</p>
                            </div>
                            <div className="qty">
                                <button onClick={() => changeQuantity(item.id, -1)}>-</button>
                                <span>{item.quantity}</span>
                                <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                            </div>
                            <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                            <button onClick={() => removeFromCart(item.id)}>Eliminar</button>
                        </article>
                    ))}
                </section>

                <aside className="box summary">
                    <h2>Resumen de Pago</h2>
                    <p className="line"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></p>
                    <p className="line"><span>Envío</span><span>${SHIPPING.toFixed(2)}</span></p>
                    <p className="line total"><span>Total</span><span>${(subtotal + SHIPPING).toFixed(2)}</span></p>
                    <h4>MÉTODO DE PAGO</h4>
                    {['Tarjeta', 'Transferencia'].map((option) => (
                        <label key={option}>
                            <input type="radio" checked={method === option} onChange={() => setMethod(option)} />
                            {option}
                        </label>
                    ))}
                    <button className="pay" onClick={pay}>PAGAR AHORA</button>
                </aside>
            </div>
        </>
    );
}