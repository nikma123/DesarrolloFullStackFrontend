// Pedidos ficticios del usuario de prueba. Los libros, precios y portadas salen de libros.js.
import { libros } from './libros';

const SHIPPING = 5; // mismo valor que usa Cart (Checkout usa 10)

// lines: [[idDelLibro, cantidad], ...]
const order = (id, date, status, lines) => {
    const items = lines.map(([bookId, quantity]) => {
        const { title, price, cover } = libros.find((book) => book.id === bookId);
        return { bookId, title, price, cover, quantity };
    });
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return { id, date: `${date}T12:00:00Z`, status, items, total: subtotal + SHIPPING };
};

// Están desordenados a propósito: el orden lo aplica useOrders.
export const pedidos = [
    order('RP-1003', '2026-05-22', 'Entregado', [[7, 1]]),
    order('RP-1008', '2026-12-09', 'En preparación', [[1, 1], [6, 2]]),
    order('RP-1001', '2026-02-14', 'Entregado', [[2, 1], [3, 1]]),
    order('RP-1006', '2026-10-03', 'Entregado', [[9, 1], [10, 1], [11, 1], [12, 1], [4, 1]]),
    order('RP-1004', '2026-07-08', 'Cancelado', [[8, 1]]),
    order('RP-1007', '2026-11-18', 'En camino', [[5, 1], [11, 1], [2, 1]]),
    order('RP-1002', '2026-03-30', 'Entregado', [[4, 2]]),
    order('RP-1005', '2026-08-27', 'Entregado', [[12, 1], [1, 1]]),
];
