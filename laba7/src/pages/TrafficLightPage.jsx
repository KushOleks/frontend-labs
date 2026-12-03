import { Link } from 'react-router';
import SignalPanel from '../SignalPanel';
import StatsBar from '../StatsBar';
import { useTrafficLights } from '../TrafficLightsContext';
import { useAuth } from '../auth/AuthContext';

export default function TrafficLightPage() {
  const { counts } = useTrafficLights();
  const { isAuthenticated } = useAuth();

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-tight">Поточний сигнал</h2>
        <Link className="btn btn-sm btn-outline" to={isAuthenticated ? '/control' : '/login'}>
          {isAuthenticated ? 'До керування' : 'Увійти для керування'}
        </Link>
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-6">
        <SignalPanel readOnly />
        <StatsBar counts={counts} />
      </div>
    </>
  );
}
