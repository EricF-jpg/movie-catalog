import { Route, Routes, Navigate } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import { Header } from './components/Header';
import { ProtectedRoute } from './components/ProtectedRoute';
import { CatalogPage } from './pages/CatalogPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { LoginPage } from './pages/LoginPage';
import { MoviePage } from './pages/MoviePage';
import { NotFoundPage } from './pages/NotFoundPage';

function ErrorFallback({ resetErrorBoundary }: { error: Error; resetErrorBoundary: () => void }) {
  return (
    <div className="state-message state-message--error">
      <h2>Что-то пошло не так</h2>
      <p>Произошла ошибка интерфейса. Попробуйте ещё раз.</p>
      <button className="button" onClick={resetErrorBoundary}>Перезагрузить страницу</button>
    </div>
  );
}

export function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <div className="app-shell">
        <Header />
        <main className="main container">
          <Routes>
            <Route path="/" element={<Navigate to="/movies" replace />} />
            <Route path="/movies" element={<CatalogPage />} />
            <Route path="/movies/:id" element={<MoviePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/favorites" element={<FavoritesPage />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <footer className="footer">© 2026 CINEMA · Учебный проект</footer>
      </div>
    </ErrorBoundary>
  );
}
