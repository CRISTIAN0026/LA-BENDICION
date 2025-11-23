import React from "react";

const historiasData = [
  {
    titulo: "La conversión de Pablo",
    autor: "Libro de Hechos",
    resumen:
      "Un perseguidor de cristianos se convierte en uno de los apóstoles más influyentes tras encontrarse con Jesús en el camino a Damasco.",
    enlace:
      "https://www.biblegateway.com/passage/?search=Hechos+9&version=RVR1960",
  },
  {
    titulo: "La fe de Corrie ten Boom",
    autor: "Historia real",
    resumen:
      "Corrie y su familia arriesgaron sus vidas salvando judíos durante la Segunda Guerra Mundial, confiando en la providencia de Dios aun en los campos de concentración.",
    enlace: "https://es.wikipedia.org/wiki/Corrie_ten_Boom",
  },
  {
    titulo: "Gladys Aylward: la misionera intrépida",
    autor: "Biografía",
    resumen:
      "Una mujer que, pese a no ser aceptada por las misiones oficiales, viajó sola a China y transformó comunidades enteras con el amor de Cristo.",
    enlace: "https://es.wikipedia.org/wiki/Gladys_Aylward",
  },
];

const Historias = () => {
  return (
    <section id="historias" className="section historias">
      <h2>Historias Cristianas</h2>
      <div className="cards-container">
        {historiasData.map((historia, index) => (
          <article key={index} className="card">
            <h3>{historia.titulo}</h3>
            <p className="card-author">Autor/Fuente: {historia.autor}</p>
            <p>{historia.resumen}</p>
            <a
              href={historia.enlace}
              target="_blank"
              rel="noopener noreferrer"
              className="card-button"
            >
              Leer más
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Historias;
