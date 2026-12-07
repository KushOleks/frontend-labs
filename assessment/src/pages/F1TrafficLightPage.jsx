import { useEffect } from 'react';
import F1TrafficLight from '../F1TrafficLight';
import SignalPanel from '../SignalPanel';
import { useTrafficLights } from '../TrafficLightsContext';

const F1_INTERVAL_MS = 10_000;

export default function F1TrafficLightPage() {
  const { f1Signal, isF1Locked, dispatchSignal } = useTrafficLights();

  useEffect(() => {
    if (isF1Locked) return;
    const timer = setInterval(() => dispatchSignal({ type: 'toggleF1' }), F1_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [dispatchSignal, isF1Locked]);

  return (
    <section aria-labelledby="f1-title">
      <h2 id="f1-title" className="mb-4 text-2xl font-semibold">Світлофор F1</h2>
      <div className="grid gap-5 lg:grid-cols-2">
        <SignalPanel readOnly />
        <section className="panel" aria-labelledby="f1-lamps">
          <div className="panel-body items-center gap-5 text-center">
            <h3 id="f1-lamps" className="text-lg font-semibold">Стартові вогні</h3>
            <F1TrafficLight signal={f1Signal} />
            <button type="button" className="btn btn-primary" disabled={isF1Locked}
              aria-describedby={isF1Locked ? 'f1-locked' : undefined}
              onClick={() => dispatchSignal({ type: 'toggleF1' })}>
              {f1Signal === 'stop' ? 'Подати сигнал старту' : 'Подати сигнал стоп'}
            </button>
            {isF1Locked && (
              <p id="f1-locked" className="text-sm text-base-content/75">
                Перемикання F1 заблоковано, поки автомобільний світлофор зелений.
              </p>
            )}
          </div>
        </section>
      </div>
    </section>
  );
}
