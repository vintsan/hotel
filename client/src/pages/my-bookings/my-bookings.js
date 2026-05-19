import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyBookings, cancelBooking } from '../../api';
import { Button } from '../../components/button/button';
import { Loader } from '../../components/loader/loader';
import styles from './my-bookings.module.css';

export const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadBookings = () => {
    setIsLoading(true);
    getMyBookings()
      .then((data) => setBookings(data))
      .catch(() => setBookings([]))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (id) => {
    try {
      await cancelBooking(id);
      loadBookings();
    } catch (err) {
      alert(err.message);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('ru-RU');
  };

  const statusClass = (status) => {
    return status === 'активна'
      ? styles.active
      : status === 'отменена'
        ? styles.cancelled
        : styles.completed;
  };

  return (
    <div className={styles.container}>
      {isLoading && <Loader />}

      <h1 className={styles.title}>Мои бронирования</h1>

      {bookings.length > 0 ? (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Номер</th>
              <th>Заезд</th>
              <th>Выезд</th>
              <th>Гости</th>
              <th>Цена за ночь</th>
              <th>Статус</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td>
                  <Link
                    to={`/rooms/${booking.room?._id}`}
                    className={styles.roomLink}
                  >
                    {booking.room?.name || 'Неизвестно'}
                  </Link>
                </td>
                <td>{formatDate(booking.checkIn)}</td>
                <td>{formatDate(booking.checkOut)}</td>
                <td>{booking.guests}</td>
                <td>{booking.room?.price || '-'} ₽</td>
                <td>
                  <span className={`${styles.status} ${statusClass(booking.status)}`}>
                    {booking.status}
                  </span>
                </td>
                <td>
                  {booking.status === 'активна' && (
                    <Button
                      variant="danger"
                      onClick={() => handleCancel(booking._id)}
                    >
                      Отменить
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        !isLoading && (
          <div className={styles.empty}>
            У вас пока нет бронирований.{' '}
            <Link to="/" style={{ textDecoration: 'underline' }}>
              Перейти к номерам
            </Link>
          </div>
        )
      )}
    </div>
  );
};
