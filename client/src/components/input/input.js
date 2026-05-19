import { forwardRef, useState, useCallback } from 'react';
import styles from './input.module.css';

// Поле ввода с меткой и отображением ошибки
export const Input = forwardRef(({ label, error, className = '', ...props }, ref) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = props.type === 'password';

  const inputClass = [
    styles.input,
    error ? styles.error : '',
    isPassword ? styles.inputWithButton : '',
  ]
    .filter(Boolean)
    .join(' ');

  const handleMouseDown = useCallback(() => {
    setShowPassword(true);
  }, []);

  const handleMouseUp = useCallback(() => {
    setShowPassword(false);
  }, []);

  return (
    <div className={`${styles.wrapper} ${className}`}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.inputWrapper}>
        <input
          ref={ref}
          className={inputClass}
          {...props}
          type={isPassword && showPassword ? 'text' : props.type}
        />
        {isPassword && (
          <button
            type="button"
            className={styles.showBtn}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleMouseDown}
            onTouchEnd={handleMouseUp}
            tabIndex={-1}
          >
            <svg className={styles.eyeIcon} viewBox="0 0 24 24">
              {showPassword ? (
                <>
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </>
              ) : (
                <>
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </>
              )}
            </svg>
          </button>
        )}
      </div>
      {error && <span className={styles.errorLabel}>{error}</span>}
    </div>
  );
});
