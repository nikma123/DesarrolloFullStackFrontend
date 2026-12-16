import { Link } from 'react-router-dom';
import styles from '../../styles/modules/Footer.module.css';
import { rutas } from '../../utils/const.js';

export default function Footer({ enlaces = rutas }) {
    return (
        <footer className={styles.pie}>
            <div className={styles.contenido}>

                <Link to="/" className={styles.marca}>
                    Relatos de Papel
                </Link>

                <nav aria-label="Pie de página">
                    <ul className={styles.lista}>
                        {enlaces.map(([ruta, texto]) => (
                            <li key={ruta}>
                                <Link
                                    to={ruta}
                                    className={styles.enlace}
                                >
                                    {texto}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

            </div>
        </footer>
    );
}