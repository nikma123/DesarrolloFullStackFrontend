import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INSTITUTIONAL_DOMAIN = '@comunidadunir.com';

export function useLogin() {

    const { startSession } = useAuth();
    const [error, setError] = useState('');

    function login({ email = '', password = '' } = {}) {

        setError('');

        const normalizedEmail = email.trim().toLowerCase();

        // Validación de campos obligatorios
        if (!normalizedEmail || !password.trim()) {
            setError('Ingresa tu correo electrónico y contraseña.');
            return false;
        }

        // Validación de formato
        if (!EMAIL_PATTERN.test(normalizedEmail)) {
            setError('Ingresa un correo electrónico válido.');
            return false;
        }

        // Validación de la regla de negocio
        if (!normalizedEmail.endsWith(INSTITUTIONAL_DOMAIN)) {
            setError('Debes utilizar tu correo institucional @comunidadunir.com.');
            return false;
        }

        // Inicialización de la sesión
        startSession(normalizedEmail);

        return true;
    }

    return { login, error };
}