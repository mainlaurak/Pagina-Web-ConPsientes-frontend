import React from "react";
import styles from "./ValoresSection.module.css";

// ✅ NOMBRES REALES (según tu captura)
import ImgCorazon from "../Nosotros_Images/valores_Corazon.png";
import ImgManos from "../Nosotros_Images/valores_Manos.png";
import ImgEquipo from "../Nosotros_Images/valores_ManosDeEquipo.png";
import ImgPiedras from "../Nosotros_Images/valores_Piedras.png";

export default function ValoresSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Título */}
        <div className={styles.titleWrap}>
          <h2 className={styles.title}>Ejes de nuestro acompañamiento</h2>
        </div>

        {/* Malla (disposición tipo Figma) */}
        <div className={styles.grid}>
          {/* Col 1 */}
          <div className={`${styles.hex} ${styles.hexTitle} ${styles.posA}`}>
            <span>Ética y{"\n"}confidencialidad</span>
          </div>

          <div className={`${styles.hex} ${styles.hexDesc} ${styles.posB}`}>
            <p>
              Actuamos con integridad y respeto absoluto por la privacidad y
              dignidad de cada persona.
            </p>
          </div>

          <div className={`${styles.hex} ${styles.hexImg} ${styles.posC}`}>
            <img src={ImgManos} alt="Acompañamiento" />
          </div>

          <div className={`${styles.hex} ${styles.hexImg} ${styles.posD}`}>
            <img src={ImgPiedras} alt="Calma" />
          </div>

          {/* Col 2 */}
          <div className={`${styles.hex} ${styles.hexTitleLight} ${styles.posE}`}>
            <span>Compromiso{"\n"}con la evidencia{"\n"}científica</span>
          </div>

          <div className={`${styles.hex} ${styles.hexDesc} ${styles.posF}`}>
            <p>
              Nuestros servicios se sustentan en prácticas actualizadas y
              validadas, garantizando intervenciones seguras y efectivas.
            </p>
          </div>

          <div className={`${styles.hex} ${styles.hexTitle} ${styles.posG}`}>
            <span>Calidez y{"\n"}humanización</span>
          </div>

          <div className={`${styles.hex} ${styles.hexDesc} ${styles.posH}`}>
            <p>
              Ofrecemos una atención cercana, empática y respetuosa,
              reconociendo la singularidad de cada consultante.
            </p>
          </div>

          {/* Col 3 */}
          <div className={`${styles.hex} ${styles.hexTitle} ${styles.posI}`}>
            <span>Accesibilidad e{"\n"}inclusión</span>
          </div>

          <div className={`${styles.hex} ${styles.hexDesc} ${styles.posJ}`}>
            <p>
              Trabajamos para que los servicios de salud mental lleguen a todas
              las personas, sin discriminación ni barreras.
            </p>
          </div>

          <div className={`${styles.hex} ${styles.hexImg} ${styles.posK}`}>
            <img src={ImgCorazon} alt="Bienestar" />
          </div>

          <div className={`${styles.hex} ${styles.hexTitleLight} ${styles.posL}`}>
            <span>Innovación y{"\n"}aprendizaje{"\n"}continuo.</span>
          </div>

          <div className={`${styles.hex} ${styles.hexDesc} ${styles.posM}`}>
            <p>
              Nos mantenemos en constante formación e investigación para ofrecer
              soluciones creativas y adaptadas a las necesidades actuales.
            </p>
          </div>

          {/* Col 4 */}
          <div className={`${styles.hex} ${styles.hexImg} ${styles.posN}`}>
            <img src={ImgEquipo} alt="Trabajo en equipo" />
          </div>

          <div className={`${styles.hex} ${styles.hexTitle} ${styles.posO}`}>
            <span>Trabajo en{"\n"}equipo y{"\n"}colaboración.</span>
          </div>

          <div className={`${styles.hex} ${styles.hexDesc} ${styles.posP}`}>
            <p>
              Valoramos la interdisciplinariedad, la cooperación y la
              construcción conjunta como base para ofrecer la mejor atención.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
