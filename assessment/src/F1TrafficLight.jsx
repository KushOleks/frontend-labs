import PropTypes from 'prop-types';
import { F1_COLUMNS } from './TrafficLightsContext';

const status = {
  idle: 'Готовий до стартової процедури',
  countdown: 'Вмикаються червоні вогні',
  hold: 'Очікування згасання вогнів',
  started: 'Старт!',
};

export default function F1TrafficLight({ phase, litColumns, locked }) {
  const visibleColumns = locked ? F1_COLUMNS : litColumns;

  return (
    <div className="grid justify-items-center gap-4">
      <div className="flex gap-2 rounded-xl bg-neutral p-3 sm:gap-3"
        role="img" aria-label={`Увімкнено ${visibleColumns} з ${F1_COLUMNS} пар червоних вогнів`}>
        {Array.from({ length: F1_COLUMNS }, (_, index) => (
          <div key={index} aria-hidden="true" className="grid gap-2">
            {[0, 1].map(lamp => (
              <span key={lamp} className={`size-6 rounded-full border sm:size-9 ${
                index < visibleColumns ? 'border-red-400 bg-red-600' : 'border-red-950 bg-red-950/45'
              }`} />
            ))}
          </div>
        ))}
      </div>
      <p className="text-xl font-semibold" role="status">{locked ? 'Стоп' : status[phase]}</p>
    </div>
  );
}

F1TrafficLight.propTypes = {
  phase: PropTypes.oneOf(Object.keys(status)).isRequired,
  litColumns: PropTypes.number.isRequired,
  locked: PropTypes.bool.isRequired,
};
