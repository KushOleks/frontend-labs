import PropTypes from 'prop-types';
import TrafficLights from './TrafficLights';
import { labels } from './Light';
import { cycle, useTrafficLights } from './TrafficLightsContext';

export default function SignalPanel({ readOnly = false }) {
  const { phaseIndex, currentSignal, isAutomatic, direction, selectSignal } = useTrafficLights();

  return (
    <section className="panel lg:self-stretch" aria-label="Демонстрація світлофора">
      <div className="panel-body items-center justify-center gap-6 text-center">
        <span className={`badge badge-outline ${isAutomatic ? 'badge-success' : ''}`}>
          {isAutomatic ? 'Автоматичний режим' : 'Ручний режим'}
        </span>
        <TrafficLights direction={direction} currentSignal={currentSignal}
          isAutomatic={isAutomatic} onSelect={readOnly ? undefined : selectSignal} />
        <div role="status">
          <p className="text-xl font-semibold">{labels[currentSignal]}</p>
          <p className="text-sm text-base-content/75">Фаза {phaseIndex + 1} / {cycle.length}</p>
        </div>
        {!readOnly && <p className="text-sm text-base-content/75">
          {isAutomatic ? 'Зупини цикл, щоб вибрати сигнал вручну.' : 'Натисни лампу, щоб вибрати сигнал.'}
        </p>}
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
  );
}

SignalPanel.propTypes = { readOnly: PropTypes.bool };
