import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { libros } from '../data/libros';
import BookCard from '../components/books/BookCard';
import Pagination from '../components/books/Pagination';

const PAGE_SIZES = [8, 16, 24];

function normalizeTitle(value) {
    // se normaliza el texto espacios, minuscula, tildes
    return value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export default function Home() {
    // useSearchParams lee la búsqueda de la cabecera y actualiza la vista cuando cambia la URL.
    const [params, setParams] = useSearchParams();
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const query = normalizeTitle(params.get('libro') || '');
    // Con texto se buscan coincidencias parciales solo por titulo.
    const results = query ? libros.filter(book => normalizeTitle(book.title).includes(query)) : libros;
    const pageCount = Math.max(1, Math.ceil(results.length / pageSize));
    const requestedPage = Number(params.get('pagina'));
    const page = Number.isSafeInteger(requestedPage) ? Math.min(pageCount, Math.max(1, requestedPage)) : 1;
    const start = (page - 1) * pageSize;
    const visibleBooks = results.slice(start, start + pageSize);

    function changePage(nextPage) {
        const nextParams = new URLSearchParams(params);
        if (nextPage === 1) nextParams.delete('pagina');
        else nextParams.set('pagina', String(nextPage));
        setParams(nextParams);
    }

    function changePageSize(nextSize) {
        setPageSize(nextSize);
        if (params.has('pagina')) changePage(1);
    }

    return (
        <section className="container py-3" aria-labelledby="catalog-title">
            <h1 id="catalog-title" className="border-bottom pb-3 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
                {query ? 'Resultados de búsqueda' : 'Libros disponibles'}
            </h1>
            {query && <p role="status">{results.length === 0 ? 'No se encontraron libros con ese título.' : `${results.length} ${results.length === 1 ? 'libro encontrado' : 'libros encontrados'}.`}</p>}
            <ul className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 list-unstyled">
                {visibleBooks.map(book => <BookCard key={book.id} book={book} />)}
            </ul>
            <Pagination page={page} pageCount={pageCount} onPageChange={changePage}
                        sizes={PAGE_SIZES} pageSize={pageSize} onPageSizeChange={changePageSize} />
        </section>
    );
}