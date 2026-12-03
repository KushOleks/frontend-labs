import TrafficLights from '../TrafficLights';
import StatsBar from '../StatsBar';
import { labels, signalDots } from '../Light';
import { cycle, useTrafficLights } from '../TrafficLightsContext';

export default function TrafficLightPage() {
  const {
    phaseIndex, currentSignal, isAutomatic, setIsAutomatic, direction, setDirection,
    intervalMs, setIntervalMs, counts, selectSignal, load, save, savedSignal, saveCurrentSignal,
  } = useTrafficLights();
  const saving = save.status === 'saving';

  return (
    <>
      <h2 className="page-title">Керування світлофором</h2>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-6">
        <section className="panel lg:self-stretch" aria-label="Демонстрація світлофора">
          <div className="panel-body items-center justify-center gap-6 text-center">
            <span className={`badge badge-outline ${isAutomatic ? 'badge-success' : ''}`}>
              {isAutomatic ? 'Автоматичний режим' : 'Ручний режим'}
            </span>
            <TrafficLights direction={direction} currentSignal={currentSignal}
              isAutomatic={isAutomatic} onSelect={selectSignal} />
            <div role="status">
              <p className="text-xl font-semibold">{labels[currentSignal]}</p>
              <p className="text-sm text-base-content/75">Фаза {phaseIndex + 1} / {cycle.length}</p>
            </div>
            <p className="text-sm text-base-content/75">
              {isAutomatic ? 'Зупини цикл, щоб вибрати сигнал вручну.' : 'Натисни лампу, щоб вибрати сигнал.'}
            </p>
            <ol className="flex flex-wrap justify-center gap-1.5" aria-label="Послідовність фаз">
              {cycle.map((color, index) => (
                <li key={index} className={`badge badge-sm ${phaseIndex === index ? 'badge-primary' : 'badge-ghost'}`}
                  aria-current={phaseIndex === index ? 'step' : undefined}>
                  {index + 1}. {labels[color]}
                </li>
              ))}
            </ol>
          </div>
        </section>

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
