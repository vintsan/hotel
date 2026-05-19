import { Routes, Route } from 'react-router-dom';
import { Header } from './components/header/header';
import { PrivateRoute, AdminRoute } from './components/private-route/private-route';
import { AvailableRooms } from './pages/available-rooms/available-rooms';
import { SingleRoom } from './pages/single-room/single-room';
import { MyBookings } from './pages/my-bookings/my-bookings';
import { Admin } from './pages/admin/admin';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import styles from './app.module.css';

export const App = () => {
  return (
    <div className={styles.app}>
      <Header />
      <div className={styles.main}>
        <Routes>
          <Route path="/" element={<AvailableRooms />} />
          <Route path="/rooms/:id" element={<SingleRoom />} />
          <Route
            path="/my-bookings"
            element={
              <PrivateRoute>
                <MyBookings />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <Admin />
              </AdminRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="*"
            element={
              <div style={{ textAlign: 'center', padding: 60 }}>
                <h1>404</h1>
                <p>Страница не найдена</p>
              </div>
            }
          />
        </Routes>
      </div>
    </div>
  );
};
