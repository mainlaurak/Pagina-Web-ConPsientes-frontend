import styles from "./SectionHeader.module.css";

export default function SectionHeader({ 
  title, 
  subtitle, 
  bgColor = "#F7E2DB", 
  bgImage = null 
}) 
{
  return (
    <div 
      className={styles.header}
      style={{
        backgroundColor: bgColor,
        backgroundImage: bgImage ? `url(${bgImage})` : "none"
      }}
    >
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
