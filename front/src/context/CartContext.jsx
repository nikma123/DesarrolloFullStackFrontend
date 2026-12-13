import {createContext, useContext} from "react";
import { useLocalStorage } from '../hooks/useLocalStorage';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useLocalStorage('cart', []);

    const addToCart = (book) =>
        setCart((items) =>
            items.some((i) => i.id === book.id)
                ? items.map((i) => (i.id === book.id ? { ...i, quantity: i.quantity + 1 } : i))
                : [...items, { ...book, quantity: 1 }]
        );

    const changeQuantity = (id, amount) =>
        setCart((items) =>
            items.map((i) => (i.id === id ? { ...i, quantity: Math.max(1, i.quantity + amount) } : i))
        );

    const removeFromCart = (id) => setCart((items) => items.filter((i) => i.id !== id));
    const clearCart = () => setCart([]);

    const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

    return (
        <CartContext.Provider
            value={{ cart, cartCount, subtotal, addToCart, changeQuantity, removeFromCart, clearCart }}
        >
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
