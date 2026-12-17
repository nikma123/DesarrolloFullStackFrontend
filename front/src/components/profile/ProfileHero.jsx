import { Link } from 'react-router-dom';

export default function ProfileHero({ name, onLogout }) {
    const firstName = name?.split(' ')[0];

    return (
        <header className="profile-hero">
            <div className="profile-hero-text">
                <p className="profile-eyebrow">Tu rincón de lectura</p>
                <h1>{firstName ? `Bienvenido` : 'Bienvenido a tu cuenta'}</h1>
                <p className="profile-hero-lead">Aquí están tus datos y las historias que han llegado a tu estante.</p>
                <div className="profile-actions">
                    <Link to="/home" className="profile-btn profile-btn-gold">
                        <i className="bi bi-book" aria-hidden="true"></i> Volver al catálogo
                    </Link>
                    <button type="button" className="profile-btn profile-btn-ghost" onClick={onLogout}>
                        <i className="bi bi-box-arrow-right" aria-hidden="true"></i> Cerrar sesión
                    </button>
                </div>
            </div>
            <div className="profile-shelf" aria-hidden="true">
                <span></span><span></span><span></span><span></span><span></span><span></span>
            </div>
        </header>
    );
}
