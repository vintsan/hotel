import { useState, useEffect } from 'react';
import { getRooms } from '../../api';
import { RoomCard } from '../../components/room-card/room-card';
import { Loader } from '../../components/loader/loader';
import styles from './available-rooms.module.css';

export const AvailableRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    maxPrice: '',
    minGuests: '',
    search: '',
  });

  useEffect(() => {
    setIsLoading(true);

    const params = {};

    if (filters.category) params.category = filters.category;
    if (filters.maxPrice) params.maxPrice = filters.maxPrice;
    if (filters.minGuests) params.minGuests = filters.minGuests;
    if (filters.search) params.search = filters.search;

    getRooms(params)
      .then((data) => setRooms(data))
      .catch(() => setRooms([]))
      .finally(() => setIsLoading(false));
  }, [filters]);

  const onFilterChange = ({ target }) => {
    setFilters((prev) => ({ ...prev, [target.name]: target.value }));
  };

  return (
    <div className={styles.container}>
      {isLoading && <Loader />}

      <h1 className={styles.title}>Доступные номера</h1>
      <p className={styles.subtitle}>Выберите номер для бронирования</p>

      <div className={styles.filters}>
        <div className={styles.filterItem}>
          <label className={styles.filterLabel}>Поиск</label>
          <input
            className={styles.filterInput}
            type="text"
            name="search"
            placeholder="Название номера..."
            value={filters.search}
            onChange={onFilterChange}
          />
        </div>

        <div className={styles.filterItem}>
          <label className={styles.filterLabel}>Категория</label>
          <select
            className={styles.filterInput}
            name="category"
            value={filters.category}
            onChange={onFilterChange}
          >
            <option value="">Все</option>
            <option value="Одноместный">Одноместный</option>
            <option value="Двухместный">Двухместный</option>
            <option value="Люкс">Люкс</option>
          </select>
        </div>

        <div className={styles.filterItem}>
          <label className={styles.filterLabel}>Макс. цена (₽)</label>
          <input
            className={styles.filterInput}
            type="number"
            name="maxPrice"
            placeholder="Например, 5000"
            value={filters.maxPrice}
            onChange={onFilterChange}
          />
        </div>

        <div className={styles.filterItem}>
          <label className={styles.filterLabel}>Мин. мест</label>
          <input
            className={styles.filterInput}
            type="number"
            min="1"
            name="minGuests"
            placeholder="Количество гостей"
            value={filters.minGuests}
            onChange={onFilterChange}
          />
        </div>
      </div>

      {rooms.length > 0 ? (
        <div className={styles.list}>
          {rooms.map((room) => (
            <RoomCard key={room._id} room={room} />
          ))}
        </div>
      ) : (
        !isLoading && (
          <div className={styles.empty}>
            Номера не найдены. Попробуйте изменить фильтры.
          </div>
        )
      )}
    </div>
  );
};
