import SignalPanel from '../SignalPanel';
import StatsBar from '../StatsBar';
import { labels, signalDots } from '../Light';
import { useTrafficLights } from '../TrafficLightsContext';

export default function ControlPage() {
  const {
    isAutomatic, setIsAutomatic, direction, setDirection,
    intervalMs, setIntervalMs, counts, load, save, savedSignal, saveCurrentSignal,
  } = useTrafficLights();
  const saving = save.status === 'saving';

  return (
    <>
      <h2 className="page-title">Керування світлофором</h2>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6">
        <SignalPanel />

        <aside className="grid min-w-0 gap-4">
          <section className="panel">
            <div className="panel-body">
              <h3 className="card-title">Керування</h3>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" className="btn btn-primary" disabled={isAutomatic} onClick={() => setIsAutomatic(true)}>Запустити</button>
                <button type="button" className="btn btn-error btn-outline" disabled={!isAutomatic} onClick={() => setIsAutomatic(false)}>Зупинити</button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm">
                  Орієнтація
                  <select className="select w-full" value={direction} onChange={event => setDirection(event.target.value)}>
                    <option value="vertical">Вертикальна</option>
                    <option value="horizontal">Горизонтальна</option>
                  </select>
                </label>
                <label className="grid gap-1.5 text-sm">
                  Тривалість фази
                  <select className="select w-full" value={intervalMs} onChange={event => setIntervalMs(Number(event.target.value))}>
                    <option value={500}>0,5 секунди</option>
                    <option value={1500}>1,5 секунди</option>
                    <option value={3000}>3 секунди</option>
                  </select>
                </label>
              </div>
            </div>
          </section>
          <section className="panel" aria-labelledby="save-card-title">
            <div className="panel-body">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 id="save-card-title" className="font-semibold">Google Sheets</h3>
                  <p className="flex items-center gap-2 text-sm text-base-content/75" role="status">
                    {savedSignal && <span className={`size-2 rounded-full ${signalDots[savedSignal]}`} aria-hidden="true" />}
                    {savedSignal ? `Збережено · ${labels[savedSignal]}` : 'Сигнал не завантажено'}
                  </p>
                </div>
                <button type="button" className="btn btn-sm btn-outline min-h-10"
                  aria-label={saving ? 'Збереження сигналу' : 'Зберегти поточний сигнал'}
                  disabled={load.status !== 'success' || saving}
                  onClick={saveCurrentSignal}>
                  {saving ? 'Збереження…' : 'Зберегти'}
                </button>
              </div>
              {saving && <p className="alert alert-info text-sm" role="status">
                <span className="loading loading-spinner loading-sm" aria-hidden="true" />
                Надсилаємо сигнал…
              </p>}
              {save.status === 'success' && <p className="alert alert-success text-sm" role="status">Збереження підтверджено.</p>}
              {save.status === 'error' && <p className="alert alert-error wrap-break-word text-sm" role="alert">Збереження не підтверджено. {save.error}</p>}
            </div>
          </section>
          <StatsBar counts={counts} />
        </aside>
      </div>
    </>
  );
}
