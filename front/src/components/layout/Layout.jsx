import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { useAuth } from '../../context/AuthContext';

export default function Layout() {
    const { isAuthenticated } = useAuth();

    return (
        <>
            <Header sesion={isAuthenticated} />
            <main>
                <Outlet /> {/* aquí se pinta la página actual */}
            </main>
            <Footer />
        </>
    );
}