import React from "react";

const cancionesData = [
  {
    titulo: "Oceans (Hillsong)",
    descripcion: "Una canción que nos recuerda caminar sobre las aguas.",
    enlace: "https://open.spotify.com/intl-es/track/1SNJTouyG6mRfHYk9Kp3W8",
  },
  {
    titulo: "Increíble (Christine D’Clario)",
    descripcion: "Nuestra fortaleza está en el Señor.",
    enlace: "https://open.spotify.com/intl-es/track/3TV8XC0r6VPHSBLdR1Fi2v",
  },
];

const Canciones = () => {
  return (
    <section id="canciones" className="section canciones">
      <h2>Canciones Cristianas</h2>
      <div className="cards-container">
        {cancionesData.map((cancion, index) => (
          <article key={index} className="card">
            <h3>{cancion.titulo}</h3>
            <p>{cancion.descripcion}</p>
            <a
              href={cancion.enlace}
              target="_blank"
              rel="noopener noreferrer"
              className="card-button"
            >
              Escuchar
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Canciones;
