import PropTypes from 'prop-types';
import Light from './Light';

export default function TrafficLights({ direction, currentSignal, isAutomatic, onSelect }) {
  return (
    <div role="group" aria-label="Лампи світлофора"
      className={`flex gap-2 rounded-3xl border border-base-300 bg-neutral p-3 sm:gap-4 sm:p-4 ${direction === 'vertical' ? 'flex-col' : 'flex-row'}`}>
      {['red', 'yellow', 'green'].map(color => (
        <Light key={color} tlColor={color} active={currentSignal === color}
          disabled={isAutomatic} onSelect={onSelect} />
      ))}
    </div>
  );
}

TrafficLights.propTypes = {
  direction: PropTypes.oneOf(['vertical', 'horizontal']).isRequired,
  currentSignal: PropTypes.oneOf(['red', 'yellow', 'green']).isRequired,
  isAutomatic: PropTypes.bool.isRequired,
  onSelect: PropTypes.func.isRequired,
};
