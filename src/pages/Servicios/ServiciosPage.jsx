import ServicioItem from "../../components/ServicioItem/ServicioItem";

import styles from "./InfoServicios/InfoServicios.module.css";


import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import SectionHeader from "../../components/SectionHeader/SectionHeader";

import img1 from "./Servicios_Images/servicios_TerapIndividual.png";
import img2 from "./Servicios_Images/servicios_TerapParejaFamiliar.png";
import img3 from "./Servicios_Images/servicios_WebinarsTalleres.png";
import img4 from "./Servicios_Images/servicios_EvaluacionesPsicologicas.png";

function ServiciosPage() {


  return (

    <>
      <Navbar />

      <SectionHeader
        title="Nuestros servicios."
        subtitle="Te acompañamos desde lo humano y lo profesional."
        bgColor="#F7F3CC"
      />

      <div>

        <p className={styles.intro}>
          En ConPsientes brindamos acompañamiento psicológico integral,
          combinando lo clínico, lo preventivo, lo organizacional y lo investigativo.
          Cada servicio está pensado para acompañarte desde lo humano,
          con herramientas profesionales y un enfoque respetuoso de tu historia.
        </p>



        <ServicioItem 
          img={img1}
          titulo="Psicoterapia individual"
          descripcion="Un espacio para conocerte, sanar y cuidar tu bienestar en un entorno seguro y empático."
        />

        <ServicioItem
          img={img2}
          titulo="Terapia de pareja o familiar"
          descripcion="Un espacio para dialogar, sanar heridas relacionales y construir vínculos más saludables."

        />

        <ServicioItem
          img={img3}
          titulo="Webinars y talleres online"
          descripcion="Encuentros grupales para reflexionar, aprender en comunidad y fortalecer tu salud emocional."
        />

        <ServicioItem
          img={img4}
          titulo="Evaluaciones psicológicas"
          descripcion="Herramientas clínicas para comprender tu salud mental y guiar tu proceso personal."
        />

      </div>

      <Footer />
    </>
  );
}

export default ServiciosPage;
