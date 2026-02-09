import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";
import SectionHeader from "../../../components/SectionHeader/SectionHeader";

import MisionVisionSection from "../MisionVision/MisionVisionSection";

import styles from "./NosotrosPage.module.css";
import QuienesSomos from "../Nosotros_Images/QuienesSomos.png";
import ValoresSection from "../Valores/ValoresSection";

function NosotrosPage() {
  return (
    <>
      <Navbar />

      {/* Header principal */}
      <SectionHeader
        title="Quienes Somos"
        subtitle="Conoce la historia y propósito que hay detrás de ConPsientes"
        bgColor="#F7D6CF"
        // bgImage="/decoracion-corazon.svg" // opcional
      />

      {/* Contenido */}
      <section className={styles.section}>
        <div className={styles.grid}>

          {/* Texto */}
          <div className={styles.textBlock}>
            <h3>De donde nace?</h3>

            <p>
              Somos un equipo de psicólogos clínicos que trabaja desde la ciencia
              y el corazón. Nos apasiona acercar la salud mental a las personas
              de forma real, empática y cercana.
            </p>

            <p>
              Creamos espacios seguros para hablar, aprender y crecer. Más que
              tratar síntomas, acompañamos experiencias humanas, con respeto y
              profesionalismo.
            </p>

            <p>
              En cada encuentro buscamos unir lo técnico con lo humano,
              ofreciendo un apoyo auténtico que te recuerde que no estás solo en
              tu camino hacia el bienestar emocional.
            </p>
          </div>

          {/* Imagen */}
          <div className={styles.imageBlock}>
            <img src={QuienesSomos} alt="Equipo ConPsientes" />
          </div>

        </div>
      </section>
      
      <MisionVisionSection />

      <ValoresSection />

      <Footer />
    </>
  );
}

export default NosotrosPage;
