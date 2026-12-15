import { Link, useSearchParams } from 'react-router-dom';
import { libros } from '../data/libros';

function normalizeTitle(value) {
    // se normaliza el texto espacios, minuscula, tildes
    return value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function BookCard({ book }) {
    return (
        <li className="col">
            {/* Toda la tarjeta es un enlace. El id identifica el libro aunque dos títulos coincidan. */}
            <Link to={`/libro/${book.id}`} className="d-block text-decoration-none text-body h-100">
                <article>
                    <img src={book.cover} alt="" width="300" height="450" loading="lazy"
                        className="w-100 h-auto rounded shadow-sm mb-3" />
                    <small className="text-secondary">{book.category}</small>
                    <h2 className="h5 mt-1 mb-1" style={{ fontFamily: 'Georgia, serif' }}>{book.title}</h2>
                    <p className="text-secondary mb-1">{book.author}</p>
                    <strong>${book.price.toFixed(2)}</strong>
                </article>
            </Link>
        </li>
    );
}

export default function Home() {
    // useSearchParams lee la búsqueda de la cabecera y actualiza la vista cuando cambia la URL.
    const [params] = useSearchParams();
    const query = normalizeTitle(params.get('libro') || '');
    // Con texto se buscan coincidencias parciales solo por titulo; sin texto se muestra los primeros ocho libros.
    const results = query ? libros.filter(book => normalizeTitle(book.title).includes(query)) : libros.slice(0, 8);

    return (
        <section className="container py-3" aria-labelledby="catalog-title">
            <h1 id="catalog-title" className="border-bottom pb-3 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                {query ? 'Resultados de búsqueda' : 'Libros disponibles'}
            </h1>
            {query && <p role="status">{results.length === 0 ? 'No se encontraron libros con ese título.' : `${results.length} ${results.length === 1 ? 'libro encontrado' : 'libros encontrados'}.`}</p>}
            <ul className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 list-unstyled">
                {results.map(book => <BookCard key={book.id} book={book} />)}
            </ul>
        </section>
    );
}