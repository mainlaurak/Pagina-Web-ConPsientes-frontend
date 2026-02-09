import { useState, useEffect, useRef } from "react";
import styles from "./Testimonios.module.css";

const testimonios = [
  {
    texto: "Me he sentido demasiado bien, he aprendido herramientas.",
    autor: "Psicoterapia Individual"
  },
  {
    texto: "Me he sentido cada día mejor, tengo más confianza conmigo mismo.",
    autor: "Terapia de pareja o familiar"
  },
  {
    texto: "Mi proceso ha sido muy positivo, ahora manejo mejor mis emociones.",
    autor: "Proceso terapéutico"
  }
];

function Testimonios() {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);

  // Auto avance cada 5 segundos
  useEffect(() => {
    const autoSlide = setInterval(() => {
      setIndex((i) => (i + 1) % testimonios.length);
    }, 5000);
    return () => clearInterval(autoSlide);
  }, []);

  // Detectar swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;

    const deltaX = e.changedTouches[0].clientX - touchStartX.current;

    if (deltaX > 50) {
      // Swipe derecha
      setIndex((prev) => (prev === 0 ? testimonios.length - 1 : prev - 1));
    } else if (deltaX < -50) {
      // Swipe izquierda
      setIndex((prev) => (prev + 1) % testimonios.length);
    }

    touchStartX.current = null;
  };

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Testimonios que Sanan</h2>

      <div
        className={styles.card}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <p className={styles.text}>“{testimonios[index].texto}”</p>
        <span className={styles.autor}>— {testimonios[index].autor}</span>
      </div>

      <div className={styles.dots}>
        {testimonios.map((_, i) => (
          <span
            key={i}
            className={`${styles.dot} ${i === index ? styles.active : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}

export default Testimonios;
