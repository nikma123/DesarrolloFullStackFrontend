import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export default function BookPurchase({ book }) {
    // Se consulta el carrito compartido
    const { cart, addToCart } = useCart();
    const inCart = cart.some(item => String(item.id) === String(book.id)); // se valida si el libro ya esta añadito

    return (
        <>
            <div className="d-flex flex-wrap align-items-baseline gap-3">
                <strong className="fs-4">${book.price.toFixed(2)}</strong>
                <span className="text-secondary">
                    {book.stock > 0 ? `Stock: ${book.stock} ${book.stock === 1 ? 'unidad' : 'unidades'}` : 'Sin existencias'}
                </span>
            </div>
            <div className="mt-2 d-grid d-sm-block">
                {inCart ? (
                    <Link className="btn btn-outline-dark" to="/carrito">
                        <i className="bi bi-cart-check me-2" aria-hidden="true" />Ya añadido · Ver carrito
                    </Link>
                ) : (
                    <button type="button" className="btn btn-dark" disabled={book.stock < 1}
                        onClick={() => addToCart(book)}>
                        <i className="bi bi-cart-plus me-2" aria-hidden="true" />
                        {book.stock < 1 ? 'Agotado' : 'Añadir al carrito'}
                    </button>
                )}
            </div>
        </>
    );
}