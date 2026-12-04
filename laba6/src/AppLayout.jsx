import { useState } from 'react';
import { NavLink, Outlet } from 'react-router';
import { useTrafficLights } from './TrafficLightsContext';

const navigation = [
  ['/', 'Головна'],
  ['/traffic-light', 'Світлофор'],
  ['/stats', 'Статистика'],
  ['/status', 'Стан'],
];

const palettes = {
  dim: 'Темна',
  light: 'Світла',
  nord: 'Північна',
  forest: 'Лісова',
};

const themeKey = 'traffic-lights-lab6-theme';

export default function AppLayout() {
  const { load, reloadTrafficLights } = useTrafficLights();

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(themeKey);
    return Object.hasOwn(palettes, saved) ? saved : 'dim';
  });

  function changeTheme(event) {
    const nextTheme = event.target.value;
    setTheme(nextTheme);
    localStorage.setItem(themeKey, nextTheme);
  }

  return (
    <div data-theme={theme} className="min-h-screen bg-base-200 text-base-content">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-10">
        <header className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Світлофор</h1>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-base-content/75">Лабораторна №6</span>
            <label className="flex items-center gap-2 text-sm">
              Палітра
              <select className="select select-ghost select-sm w-auto border-transparent bg-transparent shadow-none hover:bg-transparent focus:border-transparent focus:outline-none focus-visible:bg-base-300" value={theme} onChange={changeTheme}>
                {Object.entries(palettes).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>
          </div>
        </header>
        <nav className="mb-7 flex flex-wrap gap-1 border-b border-base-300 pb-3" aria-label="Головна навігація">
          {navigation.map(([path, label]) => (
            <NavLink key={path} to={path} end className={({ isActive }) =>
              `btn btn-sm min-h-10 ${isActive ? 'btn-primary' : 'btn-ghost'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <main id="main-content">
          {load.status === 'loading' ? (
            <div className="alert alert-info" role="status">
              <span className="loading loading-spinner loading-sm" aria-hidden="true" />
              Завантаження даних світлофора…
            </div>
          ) : (
            <>
              {load.status === 'error' && (
                <div className="alert alert-error mb-5 flex flex-wrap justify-between">
                  <div role="alert" className="min-w-0 wrap-break-word">
                    <p className="font-semibold">Не вдалося завантажити сигнал.</p>
                    <p className="text-sm">{load.error}</p>
                  </div>
                  <button type="button" className="btn btn-sm" onClick={reloadTrafficLights}>Повторити</button>
                </div>
              )}
              <Outlet />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
