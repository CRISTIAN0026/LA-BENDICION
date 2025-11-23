import React from "react";

const videosData = [
  {
    titulo: "Mensaje de esperanza",
    url: "https://www.youtube.com/embed/uueC93DohG0",
    descripcion: "Una reflexión sobre la esperanza en Cristo.",
  },
  {
    titulo: "Vivir en la gracia de Dios",
    url: "https://www.youtube.com/embed/Erzfx0Vph2E",
    descripcion: "Testimonios de transformación y gracia.",
  },
];

const Videos = () => {
  return (
    <section id="videos" className="section videos">
      <h2>Videos Cristianos</h2>
      <div className="video-grid">
        {videosData.map((video, index) => (
          <div key={index} className="video-card">
            <div className="video-wrapper">
              <iframe
                src={video.url}
                title={video.titulo}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <h3>{video.titulo}</h3>
            <p>{video.descripcion}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Videos;
