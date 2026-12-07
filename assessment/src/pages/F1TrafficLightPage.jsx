import { useEffect } from 'react';
import F1TrafficLight from '../F1TrafficLight';
import SignalPanel from '../SignalPanel';
import { useTrafficLights } from '../TrafficLightsContext';

const AUTO_START_DELAY_MS = 10_000;
const COLUMN_INTERVAL_MS = 1000;
const MIN_HOLD_MS = 200;
const MAX_HOLD_MS = 3000;

export default function F1TrafficLightPage() {
  const { f1, isF1Locked, dispatchSignal } = useTrafficLights();
  const isRunning = f1.phase === 'countdown' || f1.phase === 'hold';

  useEffect(() => () => dispatchSignal({ type: 'resetF1' }), [dispatchSignal]);

  useEffect(() => {
    if (isF1Locked) return;
    let action = 'startF1';
    let delay = AUTO_START_DELAY_MS;

    if (f1.phase === 'countdown') {
      action = 'advanceF1';
      delay = COLUMN_INTERVAL_MS;
    } else if (f1.phase === 'hold') {
      action = 'lightsOut';
      delay = MIN_HOLD_MS + Math.random() * (MAX_HOLD_MS - MIN_HOLD_MS);
    }

    const timer = setTimeout(() => dispatchSignal({ type: action }), delay);
    return () => clearTimeout(timer);
  }, [dispatchSignal, f1, isF1Locked]);


  return (
    <section aria-labelledby="f1-title">
      <h2 id="f1-title" className="mb-4 text-2xl font-semibold">Світлофор F1</h2>
      <div className="grid gap-5 lg:grid-cols-2">
        <SignalPanel readOnly />
        <section className="panel" aria-labelledby="f1-lamps">
          <div className="panel-body items-center gap-5 text-center">
            <h3 id="f1-lamps" className="text-lg font-semibold">Стартові вогні</h3>
            <F1TrafficLight phase={f1.phase} litColumns={f1.litColumns} locked={isF1Locked} />
            <button type="button" className="btn btn-primary" disabled={isF1Locked || isRunning}
              aria-describedby={isF1Locked ? 'f1-locked' : undefined}
              onClick={() => dispatchSignal({ type: 'startF1' })}>
              {isRunning ? 'Стартова процедура триває' : 'Запустити стартову процедуру'}
            </button>
            {isF1Locked && (
              <p id="f1-locked" className="text-sm text-base-content/75">
                Старт F1 заблоковано, поки автомобільний світлофор зелений.
              </p>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}
