import styles from "./Whatsapp.module.scss"
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phone = "34650712911"; 
  const message = encodeURIComponent("Hola Dariel, me gustaría discutir un proyecto");

  return (
    <a className={styles.whatsappButton}
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaWhatsapp size={32} color="black" />
    </a>
  );
}