import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Layout from './components/layout/Layout';
import Checkout from './pages/Checkout';
import Cart from './pages/Cart';

export default function App() {
    return (
        <CartProvider>
            <BrowserRouter>
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Navigate to="/home" />} />
                        <Route path="/home" element={<p>Página principal</p>} />
                        <Route path="/checkout" element={<Checkout />} />
                        <Route path="/carrito" element={<Cart />} />
                        <Route path="/login" element={<p>Inicia sesión para continuar</p>} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </CartProvider>
    );
}