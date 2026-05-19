import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginUser, getMe } from '../../api';
import { ACTION_TYPE } from '../../store/actions';
import { Input } from '../../components/input/input';
import { Button } from '../../components/button/button';
import { Loader } from '../../components/loader/loader';
import styles from './login.module.css';

export const Login = () => {
  const [form, setForm] = useState({ login: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onChange = ({ target }) => {
    setForm((prev) => ({ ...prev, [target.name]: target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await loginUser(form.login, form.password);
      const userData = await getMe();
      dispatch({ type: ACTION_TYPE.SET_USER, payload: userData });
      localStorage.setItem('user', JSON.stringify(userData));
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {isLoading && <Loader />}
      <h1 className={styles.title}>Вход</h1>

      <form className={styles.form} onSubmit={onSubmit}>
        {error && <div className={styles.error}>{error}</div>}

        <Input
          label="Логин"
          name="login"
          placeholder="Введите логин"
          value={form.login}
          onChange={onChange}
        />

        <Input
          label="Пароль"
          type="password"
          name="password"
          placeholder="Введите пароль"
          value={form.password}
          onChange={onChange}
        />

        <Button type="submit" disabled={!form.login || !form.password}>
          Войти
        </Button>
      </form>

      <div className={styles.link}>
        Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
      </div>
    </div>
  );
};
