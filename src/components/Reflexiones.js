import React from "react";

const reflexionesData = [
  {
    titulo: "Reflexión sobre la fe",
    contenido: "La fe nos guía incluso en los momentos más oscuros...",
    autor: "Luis Pérez",
  },
  {
    titulo: "La importancia de la oración",
    contenido: "La oración es un diálogo constante con nuestro Creador...",
    autor: "María Rodríguez",
  },
  {
    titulo: "Proverbios de sabiduría",
    contenido: "Aprendamos a vivir según las enseñanzas bíblicas...",
    autor: "Juan García",
  },
];

const Reflexiones = () => {
  return (
    <section id="reflexiones" className="section reflexiones">
      <h2>Reflexiones</h2>
      <div className="cards-container">
        {reflexionesData.map((reflexion, index) => (
          <article key={index} className="card">
            <h3>{reflexion.titulo}</h3>
            <p>{reflexion.contenido}</p>
            <span className="card-author">— {reflexion.autor}</span>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Reflexiones;
