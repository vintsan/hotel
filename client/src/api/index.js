// Настройки для запросов к серверу
const BASE_URL = '/api';

async function request(url, options = {}) {
  const config = {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  };

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  const response = await fetch(`${BASE_URL}${url}`, config);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Ошибка запроса');
  }

  return data;
}

// Авторизация
export const registerUser = (login, password) =>
  request('/auth/register', {
    method: 'POST',
    body: { login, password },
  });

export const loginUser = (login, password) =>
  request('/auth/login', {
    method: 'POST',
    body: { login, password },
  });

export const getMe = () => request('/auth/me');

export const logoutUser = () =>
  request('/auth/logout', {
    method: 'POST',
  });

// Номера
export const getRooms = (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return request(`/rooms${query ? `?${query}` : ''}`);
};

export const getRoom = (id) => request(`/rooms/${id}`);

export const createRoom = (data) =>
  request('/rooms', {
    method: 'POST',
    body: data,
  });

export const updateRoom = (id, data) =>
  request(`/rooms/${id}`, {
    method: 'PUT',
    body: data,
  });

export const deleteRoom = (id) =>
  request(`/rooms/${id}`, {
    method: 'DELETE',
  });

// Брони
export const getMyBookings = () => request('/bookings');

export const getAllBookings = () => request('/bookings/all');

export const createBooking = (data) =>
  request('/bookings', {
    method: 'POST',
    body: data,
  });

export const cancelBooking = (id) =>
  request(`/bookings/${id}`, {
    method: 'DELETE',
  });

export const forceDeleteBooking = (id) =>
  request(`/bookings/${id}/force`, {
    method: 'DELETE',
  });

// Пользователи (админка)
export const getUsers = () => request('/users');

export const getRoles = () => request('/users/roles');

export const updateUserRole = (userId, roleId) =>
  request(`/users/${userId}/role`, {
    method: 'PUT',
    body: { roleId },
  });

export const deleteUser = (id) =>
  request(`/users/${id}`, {
    method: 'DELETE',
  });
