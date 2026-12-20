import { useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

interface LocationState {
  from?: { pathname?: string };
}

export function LoginPage() {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const username = useAppStore((state) => state.username);
  const login = useAppStore((state) => state.login);
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as LocationState | null)?.from?.pathname ?? '/movies';

  if (username) return <Navigate to="/movies" replace />;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Введите имя пользователя.');
      return;
    }
    login(trimmedName);
    navigate(from, { replace: true });
  };

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={handleSubmit}>
        <p className="eyebrow">РАДЫ ВАС ВИДЕТЬ</p>
        <h1>Войти в Cinema</h1>
        <p className="muted">Введите имя пользователя, чтобы продолжить.</p>
        <label className="form-label" htmlFor="username">Имя пользователя</label>
        <input id="username" className="text-input" value={name}
          onChange={(event) => { setName(event.target.value); setError(''); }}
          placeholder="Например, Алекс" autoComplete="username" />
        {error && <p className="form-error">{error}</p>}
        <button className="button button--large button--full" type="submit">Войти</button>
        <p className="login-note">Это демонстрационная авторизация без пароля и сервера.</p>
      </form>
    </div>
  );
}
