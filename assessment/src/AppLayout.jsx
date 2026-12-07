import { NavLink, Outlet, useNavigate } from 'react-router';
import { useAuth } from './auth/AuthContext';
import { useTrafficLights } from './TrafficLightsContext';

const navigation = [
  ['/', 'Головна'],
  ['/traffic-light', 'Світлофор'],
  ['/stats', 'Статистика'],
  ['/status', 'Стан'],
];

export default function AppLayout() {
  const { load, reloadTrafficLights } = useTrafficLights();
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const links = [...navigation, ...(isAuthenticated
    ? [['/control', 'Керування'], ['/f1-traffic-light', 'Світлофор F1']]
    : [['/login', 'Увійти']])];

  function handleLogout() {
    logout();
    navigate('/', { replace: true });
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-10">
        <header className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Світлофор</h1>
          <span className="text-sm text-base-content/75">Залікова робота</span>
        </header>
        <nav className="mb-7 flex flex-wrap gap-1 border-b border-base-300 pb-3" aria-label="Головна навігація">
          {links.map(([path, label]) => (
            <NavLink key={path} to={path} end className={({ isActive }) =>
              `btn btn-sm min-h-10 ${isActive ? 'btn-primary' : 'btn-ghost'}`}>
              {label}
            </NavLink>
          ))}
          {isAuthenticated && <button className="btn btn-sm btn-ghost min-h-10" type="button" onClick={handleLogout}>Вийти</button>}
        </nav>
        <main id="main-content">
          {load.status === 'loading' ? (
            <div className="alert alert-info mb-5" role="status">
              <span className="loading loading-spinner loading-sm" aria-hidden="true" />
              Завантаження даних світлофора…
            </div>
          ) : (
              load.status === 'error' && (
                <div className="alert alert-error mb-5 flex flex-wrap justify-between">
                  <div role="alert" className="min-w-0 wrap-break-word">
                    <p className="font-semibold">Не вдалося завантажити сигнал.</p>
                    <p className="text-sm">{load.error}</p>
                  </div>
                  <button type="button" className="btn btn-sm" onClick={reloadTrafficLights}>Повторити</button>
                </div>
              )
          )}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
