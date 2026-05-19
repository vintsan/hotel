import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMe, logoutUser } from '../api';
import { ACTION_TYPE } from '../store/actions';

// Хук для авторизации - проверяет, залогинен ли пользователь
export function useAuth() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    getMe()
      .then((userData) => {
        dispatch({ type: ACTION_TYPE.SET_USER, payload: userData });
      })
      .catch(() => {
        dispatch({ type: ACTION_TYPE.LOGOUT });
      })
      .finally(() => {
        setIsChecking(false);
      });
  }, [dispatch]);

  const logout = async () => {
    await logoutUser();
    dispatch({ type: ACTION_TYPE.LOGOUT });
  };

  return { user, isChecking, logout };
}

// Хук для переключения тёмной темы
export function useDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark';
  });

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return { isDark, toggleTheme };
}
