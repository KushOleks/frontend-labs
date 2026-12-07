import PropTypes from 'prop-types';
import { labels, signalDots } from './Light';

export default function StatsBar({ counts }) {
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);

  return (
    <section className="panel" aria-label="Статистика ручних натискань">
      <div className="panel-body">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="card-title">Ручні натискання</h3>
          <span className="badge badge-neutral">Всього {total}</span>
        </div>
        <dl className="grid grid-cols-3 gap-1.5 sm:gap-3">
          {Object.entries(counts).map(([color, count]) => (
            <div className="min-w-0 rounded-box bg-base-200 p-2 sm:p-3" key={color}>
              <dt className="flex items-center gap-1.5 text-xs text-base-content/80 sm:text-sm">
                <span className={`size-1.5 shrink-0 rounded-full ${signalDots[color]}`} aria-hidden="true" />
                {labels[color]}
              </dt>
              <dd className="break-all text-xl font-semibold tabular-nums sm:text-2xl">{count}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
StatsBar.propTypes = { counts: PropTypes.shape({ red: PropTypes.number.isRequired, yellow: PropTypes.number.isRequired, green: PropTypes.number.isRequired }).isRequired };
