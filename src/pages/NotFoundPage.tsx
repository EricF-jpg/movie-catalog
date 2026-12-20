import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="empty-state not-found">
      <p className="eyebrow">ОШИБКА 404</p>
      <h1>Такой страницы нет</h1>
      <p>Возможно, адрес был введён неправильно или страница перемещена.</p>
      <Link className="button" to="/movies">На главную</Link>
    </div>
  );
}
