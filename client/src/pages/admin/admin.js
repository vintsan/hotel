import { useState, useEffect } from 'react';
import {
  getRooms,
  createRoom,
  updateRoom,
  deleteRoom,
  getUsers,
  getRoles,
  updateUserRole,
  deleteUser,
  getAllBookings,
} from '../../api';
import { Button } from '../../components/button/button';
import { Loader } from '../../components/loader/loader';
import styles from './admin.module.css';

export const Admin = () => {
  const [activeTab, setActiveTab] = useState('rooms');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [rooms, setRooms] = useState([]);
  const [newRoom, setNewRoom] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Одноместный',
    maxGuests: '1',
    image_url: '',
  });
  const [editRoom, setEditRoom] = useState(null);

  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);

  const [allBookings, setAllBookings] = useState([]);

  const loadRooms = async () => {
    try {
      const data = await getRooms();
      setRooms(data);
    } catch {
      setRooms([]);
    }
  };

  const loadUsers = async () => {
    try {
      const [usersData, rolesData] = await Promise.all([
        getUsers(),
        getRoles(),
      ]);
      setUsers(usersData);
      setRoles(rolesData);
    } catch {
      setUsers([]);
      setRoles([]);
    }
  };

  const loadBookings = async () => {
    try {
      const data = await getAllBookings();
      setAllBookings(data);
    } catch {
      setAllBookings([]);
    }
  };

  useEffect(() => {
    const init = async () => {
      setIsLoading(true);
      await loadRooms();

      if (activeTab === 'users') await loadUsers();
      if (activeTab === 'bookings') await loadBookings();

      setIsLoading(false);
    };

    init();
  }, [activeTab]);

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!newRoom.name || !newRoom.description || !newRoom.price) {
      setError('Заполните обязательные поля');
      return;
    }

    setIsLoading(true);

    try {
      await createRoom({
        ...newRoom,
        price: Number(newRoom.price),
        maxGuests: Number(newRoom.maxGuests),
      });
      setSuccess('Номер добавлен');
      setNewRoom({
        name: '',
        description: '',
        price: '',
        category: 'Одноместный',
        maxGuests: '1',
        image_url: '',
      });
      await loadRooms();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateRoom = async (id) => {
    setError('');
    setSuccess('');

    if (!editRoom.name || !editRoom.price) {
      setError('Заполните обязательные поля');
      return;
    }

    setIsLoading(true);

    try {
      await updateRoom(id, {
        ...editRoom,
        price: Number(editRoom.price),
        maxGuests: Number(editRoom.maxGuests),
      });
      setSuccess('Номер обновлён');
      setEditRoom(null);
      await loadRooms();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteRoom = async (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить этот номер?')) return;

    setIsLoading(true);

    try {
      await deleteRoom(id);
      setSuccess('Номер удалён');
      await loadRooms();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    setIsLoading(true);

    try {
      await updateRoom(id, { status });
      setSuccess('Статус обновлён');
      await loadRooms();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRoleChange = async (userId, roleId) => {
    setIsLoading(true);

    try {
      await updateUserRole(userId, roleId);
      setSuccess('Роль обновлена');
      await loadUsers();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить этого пользователя?'))
      return;

    setIsLoading(true);

    try {
      await deleteUser(id);
      setSuccess('Пользователь удалён');
      await loadUsers();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('ru-RU');
  };

  const statusClass = (status) => {
    return status === 'свободен'
      ? styles.available
      : status === 'забронирован'
        ? styles.booked
        : styles.maintenance;
  };

  return (
    <div className={styles.container}>
      {isLoading && <Loader />}

      <h1 className={styles.title}>Панель администратора</h1>

      {error && <div className={styles.error}>{error}</div>}
      {success && <div className={styles.success}>{success}</div>}

      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${activeTab === 'rooms' ? styles.tabActive : ''}`}
          onClick={() => setActiveTab('rooms')}
        >
          Номера
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'bookings' ? styles.tabActive : ''}`}
          onClick={() => {
            setActiveTab('bookings');
            loadBookings();
          }}
        >
          Брони
        </button>
        <button
          className={`${styles.tab} ${activeTab === 'users' ? styles.tabActive : ''}`}
          onClick={() => {
            setActiveTab('users');
            loadUsers();
          }}
        >
          Пользователи
        </button>
      </div>

      {activeTab === 'rooms' && (
        <>
          <div className={styles.form}>
            <h2 className={styles.formTitle}>Добавить новый номер</h2>
            <form onSubmit={handleCreateRoom}>
              <div className={styles.formGrid}>
                <div className={styles.fullWidth}>
                  <label className="filterLabel">Название</label>
                  <input
                    className={styles.editInput}
                    value={newRoom.name}
                    onChange={({ target }) =>
                      setNewRoom((prev) => ({ ...prev, name: target.value }))
                    }
                    placeholder="Название номера"
                  />
                </div>
                <div className={styles.fullWidth}>
                  <label className="filterLabel">Описание</label>
                  <textarea
                    className={styles.editInput}
                    rows="3"
                    value={newRoom.description}
                    onChange={({ target }) =>
                      setNewRoom((prev) => ({
                        ...prev,
                        description: target.value,
                      }))
                    }
                    placeholder="Описание номера"
                  />
                </div>
                <div>
                  <label className="filterLabel">Цена (₽)</label>
                  <input
                    className={styles.editInput}
                    type="number"
                    value={newRoom.price}
                    onChange={({ target }) =>
                      setNewRoom((prev) => ({ ...prev, price: target.value }))
                    }
                    placeholder="Цена за ночь"
                  />
                </div>
                <div>
                  <label className="filterLabel">Категория</label>
                  <select
                    className={styles.editInput}
                    value={newRoom.category}
                    onChange={({ target }) =>
                      setNewRoom((prev) => ({
                        ...prev,
                        category: target.value,
                      }))
                    }
                  >
                    <option value="Одноместный">Одноместный</option>
                    <option value="Двухместный">Двухместный</option>
                    <option value="Люкс">Люкс</option>
                  </select>
                </div>
                <div>
                  <label className="filterLabel">Макс. гостей</label>
                  <input
                    className={styles.editInput}
                    type="number"
                    min="1"
                    value={newRoom.maxGuests}
                    onChange={({ target }) =>
                      setNewRoom((prev) => ({
                        ...prev,
                        maxGuests: target.value,
                      }))
                    }
                  />
                </div>
                <div>
                  <label className="filterLabel">Фото (URL)</label>
                  <input
                    className={styles.editInput}
                    value={newRoom.image_url}
                    onChange={({ target }) =>
                      setNewRoom((prev) => ({
                        ...prev,
                        image_url: target.value,
                      }))
                    }
                    placeholder="Ссылка на изображение"
                  />
                </div>
              </div>
              <Button type="submit">Добавить номер</Button>
            </form>
          </div>

          <table className={styles.table}>
            <thead>
              <tr>
                <th>Название</th>
                <th>Категория</th>
                <th>Цена</th>
                <th>Макс. гостей</th>
                <th>Статус</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => (
                <tr key={room._id}>
                  {editRoom && editRoom._id === room._id ? (
                    <>
                      <td>
                        <input
                          className={styles.editInput}
                          value={editRoom.name}
                          onChange={({ target }) =>
                            setEditRoom((prev) => ({
                              ...prev,
                              name: target.value,
                            }))
                          }
                        />
                      </td>
                      <td>
                        <select
                          className={styles.editInput}
                          value={editRoom.category}
                          onChange={({ target }) =>
                            setEditRoom((prev) => ({
                              ...prev,
                              category: target.value,
                            }))
                          }
                        >
                          <option value="Одноместный">Одноместный</option>
                          <option value="Двухместный">Двухместный</option>
                          <option value="Люкс">Люкс</option>
                        </select>
                      </td>
                      <td>
                        <input
                          className={styles.editInput}
                          type="number"
                          value={editRoom.price}
                          onChange={({ target }) =>
                            setEditRoom((prev) => ({
                              ...prev,
                              price: target.value,
                            }))
                          }
                        />
                      </td>
                      <td>
                        <input
                          className={styles.editInput}
                          type="number"
                          value={editRoom.maxGuests}
                          onChange={({ target }) =>
                            setEditRoom((prev) => ({
                              ...prev,
                              maxGuests: target.value,
                            }))
                          }
                        />
                      </td>
                      <td>
                        <select
                          className={styles.statusSelect}
                          value={editRoom.status}
                          onChange={({ target }) =>
                            setEditRoom((prev) => ({
                              ...prev,
                              status: target.value,
                            }))
                          }
                        >
                          <option value="свободен">Свободен</option>
                          <option value="забронирован">Забронирован</option>
                          <option value="на уборке">На уборке</option>
                        </select>
                      </td>
                      <td>
                        <div className={styles.actions}>
                          <Button
                            variant="success"
                            onClick={() => handleUpdateRoom(room._id)}
                          >
                            Сохранить
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => setEditRoom(null)}
                          >
                            Отмена
                          </Button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{room.name}</td>
                      <td>{room.category}</td>
                      <td>{room.price} ₽</td>
                      <td>{room.maxGuests}</td>
                      <td>
                        <span
                          className={`${styles.status} ${statusClass(room.status)}`}
                        >
                          {room.status}
                        </span>
                      </td>
                      <td>
                        <div className={styles.actions}>
                          <Button
                            variant="outline"
                            onClick={() => setEditRoom({ ...room })}
                          >
                            Изменить
                          </Button>
                          <Button
                            variant="danger"
                            onClick={() => handleDeleteRoom(room._id)}
                          >
                            Удалить
                          </Button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {activeTab === 'bookings' && (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Пользователь</th>
              <th>Номер</th>
              <th>Заезд</th>
              <th>Выезд</th>
              <th>Гости</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {allBookings.length > 0 ? (
              allBookings.map((booking) => (
                <tr key={booking._id}>
                  <td>{booking.user?.login || 'Неизвестно'}</td>
                  <td>{booking.room?.name || 'Неизвестно'}</td>
                  <td>{formatDate(booking.checkIn)}</td>
                  <td>{formatDate(booking.checkOut)}</td>
                  <td>{booking.guests}</td>
                  <td>
                    <span
                      className={`${styles.status} ${
                        booking.status === 'активна'
                          ? styles.available
                          : booking.status === 'отменена'
                            ? styles.maintenance
                            : styles.booked
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: 24 }}>
                  Нет бронирований
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      {activeTab === 'users' && (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Логин</th>
              <th>Роль</th>
              <th>Дата регистрации</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.login}</td>
                <td>
                  <select
                    className={styles.statusSelect}
                    value={user.role?._id || ''}
                    onChange={({ target }) =>
                      handleRoleChange(user._id, target.value)
                    }
                  >
                    {roles.map((role) => (
                      <option key={role._id} value={role._id}>
                        {role.name}
                      </option>
                    ))}
                  </select>
                </td>
                <td>{formatDate(user.registered_at)}</td>
                <td>
                  <Button
                    variant="danger"
                    onClick={() => handleDeleteUser(user._id)}
                  >
                    Удалить
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
