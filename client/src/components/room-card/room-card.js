import { Link } from 'react-router-dom';
import { Button } from '../button/button';
import styles from './room-card.module.css';

// Карточка номера для отображения в списке
export const RoomCard = ({ room }) => {
  const statusClass =
    room.status === 'свободен'
      ? styles.available
      : room.status === 'забронирован'
        ? styles.booked
        : styles.maintenance;

  return (
    <div className={styles.card}>
      <img
        className={styles.image}
        src={room.image_url || 'https://via.placeholder.com/800x400'}
        alt={room.name}
      />
      <div className={styles.info}>
        <div className={styles.name}>{room.name}</div>
        <div className={styles.category}>{room.category}</div>
        <div className={styles.description}>
          {room.description.substring(0, 100)}...
        </div>
        <div className={styles.bottom}>
          <div>
            <div className={styles.price}>{room.price} ₽</div>
            <div className={styles.priceLabel}>за ночь</div>
          </div>
          <span className={`${styles.status} ${statusClass}`}>{room.status}</span>
        </div>
        <Link to={`/rooms/${room._id}`}>
          <Button variant="outline" style={{ width: '100%', marginTop: 12 }}>
            Подробнее
          </Button>
        </Link>
      </div>
    </div>
  );
};
