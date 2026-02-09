import styles from "./MisionVision.module.css";
import bg from "../Nosotros_Images/drawMisionVision.png";

export default function MisionVisionSection() {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Bases de Nuestro Enfoque</h2>

      <div className={styles.viewport}>
        <div
          className={styles.stage}
          style={{ backgroundImage: `url(${bg})` }}
        >
          <div className={`${styles.card} ${styles.mision}`}>
            <p>
              Contribuir al fortalecimiento de la salud mental de las personas mediante atención clínica
              especializada, respaldada por la evidencia científica. Nos comprometemos a brindar un
              acompañamiento ético, confidencial y centrado en las personas, con el propósito de promover
              el bienestar emocional, el crecimiento personal y una mejor calidad de vida en quienes confían
              en nosotros.
            </p>
          </div>

          <div className={`${styles.card} ${styles.vision}`}>
            <p>
              Ser una organización referente en salud mental a nivel nacional, reconocida por la excelencia
              clínica, la innovación en la atención psicológica y el impacto positivo en la calidad de vida
              de las personas, sus familias y comunidades. En Consientes aspiramos a transformar realidades
              a través de la prevención, el acompañamiento terapéutico y la promoción del bienestar integral.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
