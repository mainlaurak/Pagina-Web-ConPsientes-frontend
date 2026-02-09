import { useState } from "react";
import { Link } from "react-router-dom";     // 👈 IMPORTANTE
import styles from "./Navbar.module.css";
import logo from "./Navbar_Images/navbar_logoConpsientes.png";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className={styles.navbar}>
        
        {/* LOGO */}
        <div className={styles.left}>
          <img src={logo} alt="ConPsientes" className={styles.logo} />
        </div>

        {/* BOTÓN CENTRADO (solo móvil) */}
        <button className={styles.btnMobileCenter}>Agenda Aquí</button>

        {/* Menu HAMBURGUESA */}
        <div className={styles.burger} onClick={() => setOpen(!open)}>
          <div className={styles.line}></div>
          <div className={styles.line}></div>
          <div className={styles.line}></div>
        </div>

        {/* LINKS DESKTOP */}
        <ul className={styles.linksDesktop}>
          <li><Link to="/servicios">Servicios</Link></li>
          <li><Link to="/nosotros">Nosotros</Link></li>
          <li><Link to="/recursos">Recursos</Link></li>
          <li><Link to="/profesionales">Profesionales</Link></li>
        </ul>

        {/* BOTÓN DESKTOP */}
        <button className={styles.btnDesktop}>Agenda Aquí</button>
      </nav>

      {/* MENU MÓVIL */}
      <div className={`${styles.menuMobile} ${open ? styles.open : ""}`}>
        <Link to="/servicios">Servicios</Link>
        <Link to="/nosotros">Nosotros</Link>
        <Link to="/recursos">Recursos</Link>
        <Link to="/profesionales">Profesionales</Link>
      </div>
    </>
  );
}

export default Navbar;
