import React, { useState, useEffect } from "react";

const Header = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const toggleMenu = () => setMenuAbierto((prev) => !prev);
  const cerrarMenu = () => setMenuAbierto(false);

  useEffect(() => {
    const manejarResize = () => {
      if (window.innerWidth > 900) {
        setMenuAbierto(false);
      }
    };
    window.addEventListener("resize", manejarResize);
    return () => window.removeEventListener("resize", manejarResize);
  }, []);

  return (
    <header className="header">
      <div className="logo">La Bendición</div>

      <button
        className={`menu-toggle ${menuAbierto ? "active" : ""}`}
        onClick={toggleMenu}
        aria-label="Abrir menú"
        aria-expanded={menuAbierto}
      >
        <span></span>
      </button>

      <nav className={`nav ${menuAbierto ? "open" : ""}`}>
        <ul>
          <li>
            <a href="#reflexiones" onClick={cerrarMenu}>
              Reflexiones
            </a>
          </li>
          <li>
            <a href="#historias" onClick={cerrarMenu}>
              Historias
            </a>
          </li>
          <li>
            <a href="#videos" onClick={cerrarMenu}>
              Videos
            </a>
          </li>
          <li>
            <a href="#canciones" onClick={cerrarMenu}>
              Canciones
            </a>
          </li>
          <li>
            <a href="#versiculos" onClick={cerrarMenu}>
              Versículos
            </a>
          </li>
          <li>
            <a href="#testimonios" onClick={cerrarMenu}>
              Testimonios
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
