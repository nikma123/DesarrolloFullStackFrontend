import { Link, useParams } from 'react-router-dom';
import { libros } from '../data/libros';
import { useCart } from '../context/CartContext';

export default function BookDetail() {
    // En /libro/3, useParams devuelve id como texto ("3"); los ids del catálogo son números.
    const { id } = useParams();
    const book = libros.find(item => String(item.id) === id);
    // Se consulta el carrito compartido
    const { cart, addToCart } = useCart();
    const inCart = cart.some(item => String(item.id) === id); // se valida si el libro ya esta añadito
    return (
        <section className="container py-3">
            <Link to="/home">Volver al catálogo</Link>
            {book ? (
                <article className="row g-4 mt-2">
                    <div className="col-sm-4 col-lg-3">
                        <img src={book.cover} alt={`Portada de ${book.title}`} width="300" height="450" className="img-fluid rounded shadow-sm" />
                    </div>
                    <div className="col-sm-8">
                        <p className="text-secondary mb-1">{book.category} · {book.year}</p>
                        <h1 style={{ fontFamily: 'Georgia, serif' }}>{book.title}</h1>
                        <p className="lead">{book.author}</p>
                        <p>{book.description}</p>
                        <p>{book.pages} páginas · ISBN {book.isbn}</p>
                        <strong>${book.price.toFixed(2)}</strong>
                        <p>{book.stock}</p>
                        {/* se añade el libro seleccionado de la pestaña detalle actual. */}
                        <div className="mt-3">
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
                    </div>
                </article>
            ) : <h1 className="mt-4">Libro no encontrado</h1>}
        </section>
    );
}