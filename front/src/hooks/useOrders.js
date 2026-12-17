import { pedidos } from '../data/pedidos';

/**
 * Últimos pedidos del usuario de prueba, del más reciente al más antiguo.
 * Son datos ficticios: se muestran a cualquier usuario autenticado.
 */
export function useOrders(limit = 5) {
    // [...pedidos] copia el arreglo para que sort no altere los datos originales.
    return [...pedidos]
        .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
        .slice(0, limit);
}
