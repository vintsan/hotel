import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getRoom, createBooking } from '../../api';
import { Button } from '../../components/button/button';
import { Input } from '../../components/input/input';
import { Loader } from '../../components/loader/loader';
import styles from './single-room.module.css';

export const SingleRoom = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    getRoom(id)
      .then((data) => {
        if (!data) {
          navigate('/404');
          return;
        }
        setRoom(data);
      })
      .catch(() => navigate('/404'))
      .finally(() => setIsLoading(false));
  }, [id, navigate]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!checkIn || !checkOut) {
      setError('Выберите даты заезда и выезда');
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      setError('Дата выезда должна быть позже даты заезда');
      return;
    }

    setIsBooking(true);

    try {
      await createBooking({
        room: id,
        checkIn,
        checkOut,
        guests,
      });

      setSuccess('Номер успешно забронирован!');
      setCheckIn('');
      setCheckOut('');
      setGuests(1);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsBooking(false);
    }
  };

  if (isLoading) return <Loader />;

  if (!room) return null;

  return (
    <div className={styles.container}>
      {isBooking && <Loader />}

      <Link to="/" className={styles.backLink}>
        &larr; Назад к списку номеров
      </Link>

      <img
        className={styles.image}
        src={room.image_url || 'https://via.placeholder.com/800x400'}
        alt={room.name}
      />

      <h1 className={styles.title}>{room.name}</h1>
      <div className={styles.category}>{room.category}</div>

      <div className={styles.info}>
        <div className={styles.infoItem}>
          <div className={styles.infoValue}>{room.price} ₽</div>
          <div className={styles.infoLabel}>за ночь</div>
        </div>
        <div className={styles.infoItem}>
          <div className={styles.infoValue}>{room.maxGuests}</div>
          <div className={styles.infoLabel}>макс. гостей</div>
        </div>
        <div className={styles.infoItem}>
          <div className={styles.infoValue}>
            {room.status === 'свободен' ? 'Свободен' : 'Занят'}
          </div>
          <div className={styles.infoLabel}>статус</div>
        </div>
      </div>

      <p className={styles.description}>{room.description}</p>

      {room.status === 'свободен' ? (
        <form className={styles.bookingForm} onSubmit={handleBooking}>
          <h2 className={styles.bookingTitle}>Забронировать номер</h2>

          {error && <div className={styles.error}>{error}</div>}
          {success && <div className={styles.success}>{success}</div>}

          <div className={styles.formRow}>
            <Input
              label="Дата заезда"
              type="date"
              value={checkIn}
              onChange={({ target }) => setCheckIn(target.value)}
            />
            <Input
              label="Дата выезда"
              type="date"
              value={checkOut}
              onChange={({ target }) => setCheckOut(target.value)}
            />
          </div>

          <Input
            label="Количество гостей"
            type="number"
            min="1"
            max={room.maxGuests}
            value={guests}
            onChange={({ target }) => setGuests(Number(target.value))}
            style={{ marginBottom: 16 }}
          />

          <Button type="submit" disabled={!checkIn || !checkOut}>
            Забронировать
          </Button>
        </form>
      ) : (
        <div className={styles.bookingForm}>
          <p className={styles.unavailable}>
            Этот номер сейчас недоступен для бронирования.
          </p>
        </div>
      )}
    </div>
  );
};
