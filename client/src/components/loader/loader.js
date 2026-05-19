import styles from './loader.module.css';

// Индикатор загрузки - показывается при ожидании данных
export const Loader = () => (
  <div className={styles.overlay}>
    <div className={styles.loader}></div>
  </div>
);
