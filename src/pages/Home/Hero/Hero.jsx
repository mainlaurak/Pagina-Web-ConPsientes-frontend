import styles from "./Hero.module.css";
import heroImg from "./Hero_Images/heroImage_bannerProfesionales.png";


function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.textContainer}>
        <h1 className={styles.title}>Tu bienestar emocional importa.</h1>
        <p className={styles.subtitle}>Te acompañamos en cada paso.</p>

        <div className={styles.buttons}>
            <button className={styles.btnPrimary}>
                <span className={styles.iconCircle}>➜</span>
                Agenda aquí
            </button>

            <button className={styles.btnSecondary}>
                <span className={styles.iconCircle}>➜</span>
                Haz el test
            </button>
            </div>

      </div>

      <div className={styles.imageContainer}>
        <img src={heroImg} alt="Equipo de ConPsientes" />
      </div>
    </section>
  );
}

export default Hero;