import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Reflexiones from "./components/Reflexiones";
import Videos from "./components/Videos";
import Canciones from "./components/Canciones";
import Versiculos from "./components/Versiculos";
import Testimonios from "./components/Testimonios";
import Footer from "./components/Footer";
import Historias from "./components/Historias";

function App() {
  return (
    <div className="App">
      <Header />
      <HeroSection />
      <main>
        <Reflexiones />
        <Historias />
        <Videos />
        <Canciones />
        <Versiculos />
        <Testimonios />
      </main>
      <Footer />
    </div>
  );
}

export default App;
