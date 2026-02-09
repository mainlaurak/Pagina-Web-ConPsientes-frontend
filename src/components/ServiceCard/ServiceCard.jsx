import styles from "./ServiceCard.module.css";

function ServiceCard({ titulo, imagen }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={imagen} alt={titulo} />
      </div>
      <p className={styles.title}>{titulo}</p>
    </div>
  );
}

export default ServiceCard;
