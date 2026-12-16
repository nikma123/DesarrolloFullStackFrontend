import { BrowserRouter, Routes, Route} from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Layout from './components/layout/Layout';
import Checkout from './pages/Checkout';
import Cart from './pages/Cart';
import Home from './pages/Home';
import BookDetail from './pages/BookDetail';
import LogIn from "./pages/LogIn.jsx";
import Profile from './pages/Profile';
import AuthGuard from "./guards/AuthGuard.jsx";
import Landing from "./pages/Landing.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";

export default function App() {
    return (
        <CartProvider>
            <BrowserRouter>
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Landing/>} />
                        <Route path="/home" element={<Home />} />
                        <Route path="/libro/:id" element={<BookDetail />} />
                        <Route path="/carrito" element={<Cart />} />
                        <Route element={<ProtectedRoute />}>
                            <Route path="/checkout" element={<Checkout />} />
                        </Route>
                        <Route path="/login" element={<LogIn/>} />

                        <Route element={<AuthGuard />}>
                            <Route path="/perfil" element={<Profile />} />
                        </Route>

                    </Route>
                </Routes>
            </BrowserRouter>
        </CartProvider>
    );
}