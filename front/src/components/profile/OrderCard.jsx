import BookCover from './BookCover';

const MAX_COVERS = 3;

const describe = (item) => `${item.title} × ${item.quantity}`;

const STATUS = {
    'Entregado': { className: 'profile-status-delivered', icon: 'bi-check-circle' },
    'En camino': { className: 'profile-status-shipping', icon: 'bi-truck' },
    'En preparación': { className: 'profile-status-preparing', icon: 'bi-box-seam' },
    'Cancelado': { className: 'profile-status-cancelled', icon: 'bi-x-circle' },
};

const formatDate = (date) =>
    new Date(date).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });

export default function OrderCard({ order }) {
    const bookCount = order.items.reduce((sum, i) => sum + i.quantity, 0);
    const hidden = order.items.length - MAX_COVERS;
    const status = STATUS[order.status] ?? { className: '', icon: 'bi-info-circle' };

    return (
        <article className="profile-card profile-order">
            <div className="profile-covers">
                {order.items.slice(0, MAX_COVERS).map((item) => (
                    <BookCover key={item.bookId} src={item.cover} title={item.title} />
                ))}
                {hidden > 0 && <span className="profile-cover profile-cover-more">+{hidden}</span>}
            </div>

            <div className="profile-order-info">
                <div className="profile-order-head">
                    <h3>Pedido {order.id}</h3>
                    <span className={`profile-status ${status.className}`}>
                        <i className={`bi ${status.icon}`} aria-hidden="true"></i> {order.status}
                    </span>
                </div>
                <p className="profile-order-meta">
                    <time dateTime={order.date}>{formatDate(order.date)}</time>
                    {' · '}{bookCount} {bookCount === 1 ? 'libro' : 'libros'}
                </p>
                <p className="profile-order-titles">{order.items.map(describe).join(" · ")}</p>
            </div>

            <p className="profile-order-total">
                <span>Total</span> <strong>${order.total.toFixed(2)}</strong>
            </p>
        </article>
    );
}
