import PropTypes from 'prop-types';

const states = {
  stop: { label: 'Стоп', lamp: 'bg-error ring-error/30' },
  start: { label: 'Старт', lamp: 'bg-success ring-success/30' },
};

export default function F1TrafficLight({ signal }) {
  const { label, lamp } = states[signal];

  return (
    <div className="grid justify-items-center gap-4">
      <div className="flex gap-2 rounded-xl bg-neutral p-3 sm:gap-3" aria-hidden="true">
        {[1, 2, 3, 4, 5].map(light => (
          <span key={light} className={`size-6 rounded-full ring-2 sm:size-9 ${lamp}`} />
        ))}
      </div>
      <p className="text-xl font-semibold" role="status">{label}</p>
    </div>
  );
}

F1TrafficLight.propTypes = { signal: PropTypes.oneOf(['stop', 'start']).isRequired };
