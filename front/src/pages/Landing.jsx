import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import mundo from '../assets/mundo.webp';
import '../styles/Landing.css';

const rutas = [
  ['/', 'Inicio'],
  ['/home', 'Catálogo'],
  ['/#nosotros', 'Nosotros'],
  ['/#preguntas', 'Preguntas frecuentes'],
];

const crearEnlace = (esActual) => ([ruta, texto]) => (
    <Link key={ruta} to={ruta} aria-current={esActual(ruta) ? 'page' : undefined}>
      {texto}
    </Link>
);

function crearMenu(crearItem) {
  return function Menu({ enlaces, etiqueta }) {
    const { pathname, hash } = useLocation();
    const renderizar = crearItem(ruta => ruta === pathname + hash);
    return <nav aria-label={etiqueta}>{enlaces.map(renderizar)}</nav>;
  };
}

const Menu = crearMenu(crearEnlace);

export function Marca() {
  return <Link className="rp-marca" to="/">Relatos de Papel</Link>;
}

export function Cabecera({ }) {
  return (
      <header className="rp-barra">
        <div className="rp-ancho rp-fila">
          <Marca />
          <Menu enlaces={rutas} etiqueta="Principal" />
        </div>
      </header>
  );
}

export default function Landing({ sesion = false }) {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);

  return (
      <div className="rp">
        <Cabecera sesion={sesion} />
        <main>
          <section className="rp-ancho rp-grid rp-hero">
            <div>
              <p className="rp-kicker">Librería en línea</p>
              <h1>Cada historia abre<br /><em>un nuevo mundo.</em></h1>
              <p>Explora nuestra selección de libros y encuentra esa historia que te hará leer un capítulo más.</p>
              <Link className="rp-boton" to="/home">Explorar catálogo</Link>
            </div>
            <img src={mundo} alt="Un río nace de las páginas de un libro abierto y recorre un bosque." />
          </section>

          <section id="nosotros" className="rp-nosotros">
            <div className="rp-ancho rp-grid">
              <div>
                <p className="rp-kicker">Sobre nosotros</p>
                <h2>Una librería para<br /><em>lectores curiosos.</em></h2>
              </div>
              <p>En Relatos de Papel reunimos historias para quienes disfrutan viajando al pasado y para quienes se preguntan cómo una sola decisión puede cambiar una vida.</p>
            </div>
          </section>

          <section id="preguntas" className="rp-ancho rp-grid">
            <h2>Preguntas frecuentes</h2>
            <div>
              <details>
                <summary>¿Cómo encuentro un libro?</summary>
                <p>Busca por título, autor o ISBN en el catálogo. También puedes filtrar por categoría.</p>
              </details>
              <details>
                <summary>¿Necesito una cuenta para explorar?</summary>
                <p>Puedes consultar el catálogo y leer las sinopsis sin iniciar sesión. Solo necesitas identificarte para entrar en tu perfil.</p>
              </details>
            </div>
          </section>
        </main>
        <footer className="rp-ancho rp-fila">
          <Marca />
          <Menu enlaces={rutas.slice(1)} etiqueta="Pie de página" />
        </footer>
      </div>
  );
}
