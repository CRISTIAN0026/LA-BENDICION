import React from "react";

const testimoniosData = [
  {
    nombre: "Ana López",
    mensaje:
      "Gracias a Dios, encontré paz en medio de la tormenta. Mi fe se fortaleció cuando entregué mis cargas.",
  },
  {
    nombre: "Carlos Hernández",
    mensaje:
      "Después de años buscando respuestas, la palabra de Dios transformó mi corazón completamente.",
  },
  {
    nombre: "Daniela Ortiz",
    mensaje:
      "En comunidad, logré reconectarme con la esperanza que había perdido. Dios es fiel.",
  },
];

const Testimonios = () => {
  return (
    <section id="testimonios" className="section testimonios">
      <h2>Testimonios</h2>
      <div className="cards-container">
        {testimoniosData.map((testimonio, index) => (
          <article key={index} className="testimonial-card">
            <p className="testimonial-message">“{testimonio.mensaje}”</p>
            <span className="testimonial-author">— {testimonio.nombre}</span>
          </article>
        ))}
      </div>
      <div className="share-testimony">
        <h3>¿Quieres compartir tu testimonio?</h3>
        <p>
          Escríbenos a{" "}
          <a href="mailto:testimonios@labendicion.com">
            testimonios@labendicion.com
          </a>
        </p>
      </div>
    </section>
  );
};

export default Testimonios;
