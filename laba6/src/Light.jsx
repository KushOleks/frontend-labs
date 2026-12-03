import PropTypes from 'prop-types';

export const labels = { red: 'Червоний', yellow: 'Жовтий', green: 'Зелений' };

export const signalDots = {
  red: 'bg-red-400',
  yellow: 'bg-amber-300',
  green: 'bg-emerald-400',
};

const lampShadows = {
  red: 'shadow-red-400/50',
  yellow: 'shadow-amber-300/50',
  green: 'shadow-emerald-400/50',
};

export default function Light({ tlColor, active, disabled, onSelect }) {
  return (
    <button type="button"
      className={`signal-lamp grid size-14 place-items-center rounded-full border-2 text-neutral-950 transition sm:size-20
        ${signalDots[tlColor]} ${active ? `border-white/80 shadow-lg ${lampShadows[tlColor]}` : 'border-transparent opacity-30'}
        ${disabled ? 'cursor-default' : 'cursor-pointer hover:brightness-125'}`}
      aria-label={labels[tlColor]} aria-pressed={active} disabled={disabled}
      onClick={() => onSelect(tlColor)}
    >
      {active && <span className="text-xl font-bold" aria-hidden="true">✓</span>}
    </button>
  );
}
Light.propTypes = {
  tlColor: PropTypes.oneOf(['red', 'yellow', 'green']).isRequired,
  active: PropTypes.bool.isRequired,
  disabled: PropTypes.bool.isRequired,
  onSelect: PropTypes.func.isRequired,
};
