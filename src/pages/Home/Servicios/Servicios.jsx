import { useRef } from "react";
import styles from "./Servicios.module.css";

import img1 from "./Servicios_Images/servicios_TerapIndividual.png";
import img2 from "./Servicios_Images/servicios_TerapParejaFamiliar.png";
import img3 from "./Servicios_Images/servicios_WebinarsTalleres.png";
import img4 from "./Servicios_Images/servicios_EvaluacionesPsicologicas.png";

function Servicios() {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
  const card = sliderRef.current.querySelector(`.${styles.card}`);

  if (!card) return;

        const cardWidth = card.offsetWidth + 20; // card + gap
        sliderRef.current.scrollBy({ left: -cardWidth, behavior: "smooth" });
        };

        const scrollRight = () => {
        const card = sliderRef.current.querySelector(`.${styles.card}`);

        if (!card) return;

        const cardWidth = card.offsetWidth + 20; // card + gap
        sliderRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
        };

  const servicios = [
    { titulo: "Psicoterapia individual", imagen: img1 },
    { titulo: "Terapia de pareja o familiar", imagen: img2 },
    { titulo: "Webinars y Talleres Online", imagen: img3 },
    { titulo: "Evaluaciones Psicológicas", imagen: img4 }
  ];

  return (
    
    <section className={styles.section}>

      {/* SI SE DESEA HABILITAR EL TITULO DE NUESTROS SERVICIOS EN LA PAG P/PAL */}

  {/* <h2 className={styles.sectionTitle}>Nuestros servicios</h2> */}

    <div className={styles.sliderWrapper}>
  <button className={styles.arrowLeft} onClick={scrollLeft}>⟪</button>

  <div className={styles.slider} ref={sliderRef}>
    {servicios.map((serv, i) => (
      <div key={i} className={styles.card}>
        <img className={styles.image} src={serv.imagen} alt={serv.titulo} />
        <p className={styles.title}>{serv.titulo}</p>
      </div>
    ))}
  </div>

  <button className={styles.arrowRight} onClick={scrollRight}>⟫</button>
</div>

    </section>
  );
}

export default Servicios;
