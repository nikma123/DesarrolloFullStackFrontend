import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import mundo from '../assets/mundo.webp';
import '../styles/Landing.css';

function Portada() {
  return (
      <section className="landing__seccion landing__seccion--portada" aria-labelledby="titulo-portada">
        <div className="landing__contenido">
          <div>
            <p className="landing__etiqueta">Librería en línea</p>
            <h1 className="landing__titulo" id="titulo-portada">
              Cada historia abre<br />
              <em className="landing__enfasis">un nuevo mundo.</em>
            </h1>
            <p className="landing__descripcion">
              Explora nuestra selección de libros y encuentra esa historia que te hará leer un capítulo más.
            </p>
            <Link className="landing__enlace-catalogo" to="/home">Explorar catálogo</Link>
          </div>
          <img className="landing__ilustracion" src={mundo}
               alt="Un río nace de las páginas de un libro abierto y recorre un bosque." />
        </div>
      </section>
  );
}

function Nosotros() {
  return (
      <section id="nosotros" className="landing__seccion landing__seccion--nosotros" aria-labelledby="titulo-nosotros">
        <div className="landing__contenido">
          <div>
            <p className="landing__etiqueta">Sobre nosotros</p>
            <h2 className="landing__titulo" id="titulo-nosotros">
              Una librería para<br /><em>lectores curiosos.</em>
            </h2>
          </div>
          <p className="landing__descripcion">
            En Relatos de Papel reunimos historias para quienes disfrutan viajando al pasado
            y para quienes se preguntan cómo una sola decisión puede cambiar una vida.
          </p>
        </div>
      </section>
  );
}

function PreguntasFrecuentes() {
  return (
      <section id="preguntas" className="landing__seccion landing__seccion--preguntas" aria-labelledby="titulo-preguntas">
        <div className="landing__contenido">
          <h2 className="landing__titulo" id="titulo-preguntas">Preguntas frecuentes</h2>
          <div>
            <details className="landing__pregunta">
              <summary className="landing__enunciado">¿Cómo encuentro un libro?</summary>
              <p className="landing__respuesta">
                Busca por título, autor o ISBN en el catálogo. También puedes filtrar por categoría.
              </p>
            </details>
            <details className="landing__pregunta">
              <summary className="landing__enunciado">¿Necesito una cuenta para explorar?</summary>
              <p className="landing__respuesta">
                Puedes consultar el catálogo y leer las sinopsis sin iniciar sesión.
                Solo necesitas identificarte para entrar en tu perfil.
              </p>
            </details>
          </div>
        </div>
      </section>
  );
}

export default function Landing() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);

  return (
      <main className="landing">
        <Portada />
        <Nosotros />
        <PreguntasFrecuentes />
      </main>
  );
}
