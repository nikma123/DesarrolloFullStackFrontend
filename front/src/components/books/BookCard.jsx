import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
    return (
        <li className="col">
            {/* Toda la tarjeta es un enlace. El id identifica el libro aunque dos títulos coincidan. */}
            <Link to={`/libro/${book.id}`} className="book-link d-block text-decoration-none text-body h-100">
                <article className="d-flex flex-column h-100">
                    <div className="book-stage mb-3">
                        <img src={book.cover} alt="" width="300" height="450" loading="lazy" className="book-cover" />
                    </div>
                    <small className="book-genre">{book.category}</small>
                    <h2 className="book-title h5 my-1">{book.title}</h2>
                    <p className="text-secondary mb-3">{book.author}</p>
                    <div className="mt-auto pt-2 border-top d-flex justify-content-between align-items-center">
                        <strong>${book.price.toFixed(2)}</strong>
                        <i className="bi bi-arrow-right" aria-hidden="true" />
                    </div>
                </article>
            </Link>
        </li>
    );
}