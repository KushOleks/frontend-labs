import PropTypes from 'prop-types';
import { labels } from './Light';

export default function StateSummary({ currentSignal, phaseIndex, isAutomatic, direction, intervalMs, total }) {
  return <section className="panel" aria-label="Поточний стан"><div className="panel-body"><h3 className="card-title">Поточний стан</h3>
    <dl className="grid gap-3 text-sm sm:grid-cols-2 [&_dt]:text-base-content/75 [&_dd]:mt-1 [&_dd]:font-semibold"><div><dt>Сигнал</dt><dd role="status">{labels[currentSignal]} · Фаза {phaseIndex + 1} / 4</dd></div>
      <div><dt>Режим</dt><dd>{isAutomatic ? 'Автоматичний' : 'Ручний'}</dd></div>
      <div><dt>Орієнтація</dt><dd>{direction === 'vertical' ? 'Вертикальна' : 'Горизонтальна'}</dd></div>
      <div><dt>Тривалість фази</dt><dd>{intervalMs / 1000} с</dd></div>
      <div><dt>Ручних натискань</dt><dd>{total}</dd></div></dl></div>
  </section>;
}
StateSummary.propTypes = {
  currentSignal: PropTypes.string.isRequired, phaseIndex: PropTypes.number.isRequired,
  isAutomatic: PropTypes.bool.isRequired, direction: PropTypes.string.isRequired,
  intervalMs: PropTypes.number.isRequired, total: PropTypes.number.isRequired,
};
