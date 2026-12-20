import { NavLink, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

export function Header() {
  const username = useAppStore((state) => state.username);
  const favoritesCount = useAppStore((state) => state.favorites.length);
  const logout = useAppStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header__inner">
        <NavLink className="brand" to="/movies">CINEMA<span>●</span></NavLink>
        <nav className="nav">
          <NavLink to="/movies" className={({ isActive }) => isActive ? 'nav__link active' : 'nav__link'}>
            Каталог
          </NavLink>
          <NavLink to="/favorites" className={({ isActive }) => isActive ? 'nav__link active' : 'nav__link'}>
            Избранное <span className="counter">{favoritesCount}</span>
          </NavLink>
        </nav>
        <div className="header__user">
          {username ? (
            <>
              <span className="user-name">{username}</span>
              <button className="button button--small button--ghost" onClick={handleLogout}>Выйти</button>
            </>
          ) : (
            <NavLink className="button button--small" to="/login">Войти</NavLink>
          )}
        </div>
      </div>
    </header>
  );
}
