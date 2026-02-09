import styles from "./InfoServicios/InfoServicios.module.css";
import img1 from "../Servicios_Images/servicios_TerapIndividual.png";
import img2 from "../Servicios_Images/servicios_TerapParejaFamiliar.png";
import img3 from "../Servicios_Images/servicios_WebinarsTalleres.png";
import img4 from "../Servicios_Images/servicios_EvaluacionesPsicologicas.png";



function InfoServicios() {
  const data = [
    {
      img: img1,
      title: "Psicoterapia\nindividual",
      highlight: "Un espacio",
      text: "para conocerte, sanar y cuidar tu bienestar en un entorno seguro y empático."
    },
    {
      img: img2,
      title: "Terapia de\npareja o\nfamiliar",
      highlight: "Un espacio",
      text: "para dialogar, sanar heridas relacionales y construir vínculos más saludables."
    },
    {
      img: img3,
      title: "Webinars y\ntalleres\nOnline",
      highlight: "Encuentros",
      text: "grupales para reflexionar, aprender en comunidad y fortalecer tu salud emocional."
    },
    {
      img: img4,
      title: "Evaluaciones\npsicológicas",
      highlight: "Herramientas",
      text: "clínicas para comprender tu salud mental y guiar tu proceso personal."
    }
  ];

  return (
    <section className={styles.section}>

      {/* Texto introductorio
      <p className={styles.intro}>
        En ConPsientes brindamos acompañamiento psicológico integral,
        combinando lo clínico, lo preventivo, lo organizacional y lo investigativo.
        Cada servicio está pensado para acompañarte desde lo humano, 
        con herramientas profesionales y un enfoque respetuoso de tu historia.
      </p> */}

      {/* Cards */}
      <div className={styles.cardsContainer}>
        {data.map((item, idx) => ( 

          
          <div className={styles.card} key={idx}>
            <img src={item.img} className={styles.image} alt={item.title} />

            <div className={styles.titleBlock}>
              {item.title.split("\n").map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            <p className={styles.text}>
              <span className={styles.highlight}>{item.highlight}</span> {item.text}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}

export default InfoServicios;
