import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLogin } from '../hooks/useLogin';
import InputField from '../components/login/InputFields.jsx';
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
                    <InputField
                        id="email"
                        label="Correo electrónico"
                        type="email"
                        placeholder="usuario@comunidadunir.com"
                        autoComplete="email"
                        value={email}
                        onValueChange={setEmail}
                        required
                    />
                    <InputField
                        id="password"
                        label="Contraseña"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onValueChange={setPassword}
                        required
                    />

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