import { businessProfilePath } from "../lib/businessProfile";
import styles from "./spotlight.module.css";

export default function SpotlightCard({ business }) {
  return (
    <a className={styles.card} href={businessProfilePath(business)} aria-label={`View ${business.name} profile`}>
      <span className={styles.badge}>BHP Spotlight</span>
      <h2 className={styles.name}>{business.name}</h2>
      <span className={styles.button}>View profile <span aria-hidden="true">→</span></span>
      <span className={styles.star} aria-hidden="true" />
    </a>
  );
}
