import { useState } from 'react';

export default function BookCover({ src, title }) {
    const [failed, setFailed] = useState(false);

    // Sin portada, o si la imagen externa no carga, se dibuja un lomo con la inicial.
    if (!src || failed)
        return (
            <span className="profile-cover profile-cover-fallback" role="img" aria-label={title} title={title}>
                {title.charAt(0)}
            </span>
        );

    return (
        <img className="profile-cover" src={src} alt={title} title={title} loading="lazy"
             onError={() => setFailed(true)} />
    );
}
