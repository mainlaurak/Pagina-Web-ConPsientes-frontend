import Navbar from "../../components/Navbar/Navbar";
import Hero from "./Hero/Hero";
import Servicios from "./Servicios/Servicios";
import Testimonios from "./Testimonios/Testimonios";
import Footer from "../../components/Footer/Footer";



function HomePage() {
  return (
    <>
      {/* Barra de navegación */}
      <Navbar />

      {/* Sección principal / banner */}
      <main>
        <Hero />

        {/* Sección de servicios */}
        <Servicios />

        {/* Testimonios de usuarios */}
        <Testimonios />
      </main>

        {/* Footer */}
      <Footer />
    </>
  );
}

export default HomePage;
