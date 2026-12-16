import { Link, useParams } from 'react-router-dom';
import { libros } from '../data/libros';
import BookPurchase from '../components/books/BookPurchase';

export default function BookDetail() {
    // En /libro/3, useParams devuelve id como texto ("3"); los ids del catálogo son números.
    const { id } = useParams();
    const book = libros.find(item => String(item.id) === id);
    return (
        <section className="container py-3">
            <Link to="/home">Volver al catálogo</Link>
            {book ? (
                <article className="row g-4 mt-2">
                    <div className="col-sm-4 col-lg-3">
                        <img src={book.cover} alt={`Portada de ${book.title}`} width="300" height="450" className="img-fluid rounded shadow-sm" />
                    </div>
                    <div className="col-sm-8">
                        <p className="text-secondary mb-1">{book.category}</p>
                        <h1 style={{ fontFamily: 'Georgia, serif' }}>{book.title}</h1>
                        <p className="lead">{book.author}</p>
                        <p>{book.description}</p>
                        <dl className="d-flex flex-wrap gap-3 gap-lg-4 border-bottom pb-3">
                            <div><dt>Año</dt><dd className="mb-0">{book.year}</dd></div>
                            <div><dt>Páginas</dt><dd className="mb-0">{book.pages}</dd></div>
                            <div><dt>ISBN</dt><dd className="mb-0">{book.isbn}</dd></div>
                        </dl>
                        <BookPurchase book={book} />
                    </div>
                </article>
            ) : <h1 className="mt-4">Libro no encontrado</h1>}
        </section>
    );
}