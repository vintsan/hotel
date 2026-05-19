import { Navigate } from 'react-router-dom';

// Компонент для защиты маршрутов - только для авторизованных
export const PrivateRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Компонент для защиты маршрутов - только для администратора
export const AdminRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== 'Администратор') {
    return <Navigate to="/" replace />;
  }

  return children;
};
