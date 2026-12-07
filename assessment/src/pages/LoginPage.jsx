import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../auth/AuthContext';

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const from = location.state?.from;
  const fromProtectedPage = ['/control', '/f1-traffic-light'].includes(from?.pathname);
  const destination = fromProtectedPage
    ? { pathname: from.pathname, search: from.search, hash: from.hash }
    : '/control';

  if (isAuthenticated) return <Navigate to={destination} replace />;

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!login({ username: form.get('username'), password: form.get('password') })) {
      setError('Неправильне ім’я користувача або пароль.');
      return;
    }
    navigate(destination, { replace: true });
  }

  return (
    <section className="panel mx-auto max-w-md" aria-labelledby="login-title">
      <div className="panel-body">
        <h2 className="card-title" id="login-title">Вхід до керування</h2>
        {fromProtectedPage && (
          <p className="alert alert-error text-sm" role="status">
            Щоб відкрити захищену сторінку, увійди в обліковий запис.
          </p>
        )}
        <p className="text-sm text-base-content/75">Навчальні дані: <code>student</code> / <code>traffic</code></p>
        <form className="grid gap-4" onSubmit={handleSubmit} onChange={() => setError('')}>
          <label className="grid gap-1.5 text-sm">
            Ім’я користувача
            <input className="input w-full" name="username" autoComplete="username" required />
          </label>
          <label className="grid gap-1.5 text-sm">
            Пароль
            <input className="input w-full" name="password" type="password" autoComplete="current-password" required />
          </label>
          {error && <p className="alert alert-error text-sm" role="alert">{error}</p>}
          <button className="btn btn-primary" type="submit">Увійти</button>
        </form>
      </div>
    </section>
  );
}
