import { useLocation } from 'react-router-dom';

export default function Profile() {
    const { state } = useLocation();
    const email = state?.email;

    return (
        <section className="container py-4">
            <h1>Mi perfil</h1>
            {email && <p>Sesión iniciada como {email}</p>}
            <p className="text-muted">
                Modo de demostración: las credenciales no se verifican contra usuarios registrados.
            </p>
        </section>
    );
}
