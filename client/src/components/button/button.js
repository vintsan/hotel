import styles from './button.module.css';

// Кнопка с разными стилями: primary, danger, success, outline
export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const classNames = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classNames} {...props}>
      {children}
    </button>
  );
};
