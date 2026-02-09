import styles from "./Footer.module.css";
import ig from "./Footer_Icons/instagram.svg";
// import fb from "./Footer_Icons/facebook.svg";
// import yt from "./Footer_Icons/youtube.svg";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.col}>
        <h3>Contáctanos</h3>
        <p>psicologia@conpsientes.com</p>
        <p>+57 322555262</p>
      </div>

      <div className={styles.col}>
        <h3>Redes Sociales</h3>
        <div className={styles.icons}>
          <a href="https://www.instagram.com/conpsientes/" target="_blank" rel="noopener noreferrer">
          <img src={ig} alt="Instagram" /><span>Instagram</span></a>

          {/* SI SE DESEA AÑADIR OTRAS REDES SOCIALES, DESCOMENTAR EL CODIGO DE ABAJO */}
          
          {/* <a href="#"><img src={fb} alt="Facebook" /><span>Facebook</span></a>
          <a href="#"><img src={yt} alt="Youtube" /><span>YouTube</span></a> */}
        </div>
      </div>
    </footer>

    
  );
}

export default Footer;
