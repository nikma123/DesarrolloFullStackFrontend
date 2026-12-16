export default function Pagination({ page, pageCount, onPageChange, sizes, pageSize, onPageSizeChange }) {
    return (
        <nav aria-label="Paginación del catálogo" className="d-flex flex-wrap justify-content-center align-items-center gap-3 mt-4">
            <label className="d-flex align-items-center gap-2">
                Libros por página
                <select className="form-select form-select-sm w-auto" value={pageSize}
                    onChange={event => onPageSizeChange(Number(event.target.value))}>
                    {sizes.map(size => <option key={size} value={size}>{size}</option>)}
                </select>
            </label>
            <button type="button" className="btn btn-outline-dark" aria-label="Página anterior" title="Página anterior"
                disabled={page === 1} onClick={() => onPageChange(page - 1)}>
                <i className="bi bi-chevron-left" aria-hidden="true" />
            </button>
            <span role="status">Página {page} de {pageCount}</span>
            <button type="button" className="btn btn-outline-dark" aria-label="Página siguiente" title="Página siguiente"
                disabled={page === pageCount} onClick={() => onPageChange(page + 1)}>
                <i className="bi bi-chevron-right" aria-hidden="true" />
            </button>
        </nav>
    );
}