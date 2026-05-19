import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth, useDarkMode } from '../../hooks';
import styles from './header.module.css';

export const Header = () => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useDarkMode();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        Бронирование отелей
      </Link>

      <nav className={styles.nav}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `${styles.link} ${isActive ? styles.active : ''}`
          }
        >
          Номера
        </NavLink>

        {user && (
          <NavLink
            to="/my-bookings"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ''}`
            }
          >
            Мои брони
          </NavLink>
        )}

        {user?.role === 'Администратор' && (
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ''}`
            }
          >
            Админка
          </NavLink>
        )}

        <button onClick={toggleTheme} className={styles.logoutBtn}>
          {isDark ? 'Светлая' : 'Тёмная'}
        </button>

        {user ? (
          <div className={styles.userInfo}>
            <span className={styles.userName}>{user.login}</span>
            <button onClick={handleLogout} className={styles.logoutBtn}>
              Выйти
            </button>
          </div>
        ) : (
          <div className={styles.userInfo}>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ''}`
              }
            >
              Вход
            </NavLink>
            <NavLink
              to="/register"
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ''}`
              }
            >
              Регистрация
            </NavLink>
          </div>
        )}
      </nav>
    </header>
  );
};
