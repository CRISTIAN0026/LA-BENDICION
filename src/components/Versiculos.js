import React from "react";

const versiculosData = [
  {
    cita: "Filipenses 4:13",
    texto: "Todo lo puedo en Cristo que me fortalece.",
  },
  {
    cita: "Jeremías 29:11",
    texto:
      "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.",
  },
  {
    cita: "Salmos 23:1",
    texto: "Jehová es mi pastor; nada me faltará.",
  },
];

const Versiculos = () => {
  return (
    <section id="versiculos" className="section versiculos">
      <h2>Versículos Bíblicos</h2>
      <div className="cards-container">
        {versiculosData.map((versiculo, index) => (
          <article key={index} className="verse-card">
            <h3>{versiculo.cita}</h3>
            <p>{versiculo.texto}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Versiculos;
