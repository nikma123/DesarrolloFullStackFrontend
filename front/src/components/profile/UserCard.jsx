// Solo se muestran los datos que el usuario tiene. AuthContext solo expone email;
// name, phone, address y city llegan de data/perfilDemo.js (ficticios) y se identifican con demo.
const FIELDS = [
    { key: 'email', label: 'Correo electrónico', icon: 'bi-envelope' },
    { key: 'phone', label: 'Teléfono', icon: 'bi-telephone' },
    { key: 'address', label: 'Dirección', icon: 'bi-house' },
    { key: 'city', label: 'Ciudad', icon: 'bi-geo-alt' },
];

const getInitial = (user) => (user.name || user.email || '?').trim().charAt(0).toUpperCase();

export default function UserCard({ user, demo = false }) {
    return (
        <section className="profile-card profile-user" aria-labelledby="profile-user-title">
            <div className="profile-user-head">
                <div className="profile-avatar" aria-hidden="true">{getInitial(user)}</div>
                <h2 id="profile-user-title">{user.name ?? 'Mi cuenta'}</h2>
            </div>
            <dl className="profile-details">
                {FIELDS.filter(({ key }) => user[key]).map(({ key, label, icon }) => (
                    <div key={key}>
                        <dt><i className={`bi ${icon}`} aria-hidden="true"></i> {label}</dt>
                        <dd>{user[key]}</dd>
                    </div>
                ))}
            </dl>
            {demo && (
                <p className="profile-demo-note">
                    <i className="bi bi-info-circle" aria-hidden="true"></i> Datos personales de demostración (ficticios). Solo el correo es el de tu sesión.
                </p>
            )}
        </section>
    );
}
