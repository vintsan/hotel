import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { registerUser, getMe } from '../../api';
import { ACTION_TYPE } from '../../store/actions';
import { Input } from '../../components/input/input';
import { Button } from '../../components/button/button';
import { Loader } from '../../components/loader/loader';
import styles from './register.module.css';

export const Register = () => {
  const [form, setForm] = useState({
    login: '',
    password: '',
    confirmPassword: '',
  });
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

    if (form.password !== form.confirmPassword) {
      setError('Пароли не совпадают');
      return;
    }

    if (form.password.length < 6) {
      setError('Пароль должен быть не менее 6 символов');
      return;
    }

    setIsLoading(true);

    try {
      await registerUser(form.login, form.password);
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
      <h1 className={styles.title}>Регистрация</h1>

      <form className={styles.form} onSubmit={onSubmit}>
        {error && <div className={styles.error}>{error}</div>}

        <Input
          label="Логин"
          name="login"
          placeholder="Придумайте логин"
          value={form.login}
          onChange={onChange}
        />

        <Input
          label="Пароль"
          type="password"
          name="password"
          placeholder="Придумайте пароль"
          value={form.password}
          onChange={onChange}
        />

        <Input
          label="Повтор пароля"
          type="password"
          name="confirmPassword"
          placeholder="Повторите пароль"
          value={form.confirmPassword}
          onChange={onChange}
        />

        <Button
          type="submit"
          disabled={!form.login || !form.password || !form.confirmPassword}
        >
          Зарегистрироваться
        </Button>
      </form>

      <div className={styles.link}>
        Уже есть аккаунт? <Link to="/login">Войти</Link>
      </div>
    </div>
  );
};
