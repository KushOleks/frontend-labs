import { useTrafficLights } from '../TrafficLightsContext';
import StatsBar from '../StatsBar';
import StateSummary from '../StateSummary';

export default function StatsPage() {
  const state = useTrafficLights();
  const total = Object.values(state.counts).reduce((sum, count) => sum + count, 0);
  return <><h2 className="page-title">Статистика</h2><div className="grid items-start gap-4 lg:grid-cols-2">
    <StatsBar counts={state.counts} /><StateSummary {...state} total={total} />
  </div></>;
}
