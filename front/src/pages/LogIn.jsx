import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLogin } from '../hooks/useLogin';
import '../styles/LogIn.css';

export default function LogIn() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, error } = useLogin();
    const navigate = useNavigate();

    function handleSubmit(event) {

        event.preventDefault();

        if (login({ email, password })) {
            navigate('/perfil', { replace: true });
        }
    }

    return (
        <main className="login-container">
            <section className="login-card">
                <h1>Iniciar sesión</h1>
                <p>Ingresa tu correo electrónico institucional</p>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">
                            Correo electrónico
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className="form-control"
                            placeholder="usuario@comunidadunir.com"
                            autoComplete="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">
                            Contraseña
                        </label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            className="form-control"
                            autoComplete="current-password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                        />
                    </div>
                    {error && <p className="text-danger" role="alert">{error}</p>}
                    <button
                        type="submit"
                        className="btn btn-primary w-100">
                        Iniciar sesión
                    </button>
                </form>
            </section>
        </main>
    );
}