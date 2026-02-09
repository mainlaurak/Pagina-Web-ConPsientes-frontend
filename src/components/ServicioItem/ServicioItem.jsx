import styles from "./ServicioItem.module.css";

function ServicioItem({ img, titulo, descripcion }) {
  return (
    <div className={styles.servicioItem}>
      <img src={img} alt={titulo} />

      <div>
        <div className={styles.titulo}>{titulo}</div>
        <p className={styles.descripcion}>{descripcion}</p>
      </div>
    </div>
  );
}

export default ServicioItem;
