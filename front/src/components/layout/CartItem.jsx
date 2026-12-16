import { useCart } from '../../context/CartContext';

export default function CartItem({ item }) {
    const { changeQuantity, removeFromCart } = useCart();

    return (
        <article className="card card-anim flex-row align-items-center gap-3 p-3 mb-3">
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
    );
}