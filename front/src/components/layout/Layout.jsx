import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
    return (
        <>
            <Header />
            <main>
                <Outlet /> {/* aquí se pinta la página actual */}
            </main>
            <Footer />
        </>
    );
}