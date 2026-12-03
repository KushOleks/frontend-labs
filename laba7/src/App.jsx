import { Routes, Route } from 'react-router';
import AppLayout from './AppLayout';
import HomePage from './pages/HomePage';
import TrafficLightPage from './pages/TrafficLightPage';
import StatsPage from './pages/StatsPage';
import StatusPage from './pages/StatusPage';
import RequireAuth from './auth/RequireAuth';
import ControlPage from './pages/ControlPage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return <Routes><Route element={<AppLayout />}>
    <Route index element={<HomePage />} />
    <Route path="traffic-light" element={<TrafficLightPage />} />
    <Route path="stats" element={<StatsPage />} />
    <Route path="status" element={<StatusPage />} />
    <Route path="login" element={<LoginPage />} />
    <Route element={<RequireAuth />}>
      <Route path="control" element={<ControlPage />} />
    </Route>
    <Route path="*" element={<NotFoundPage />} />
  </Route></Routes>;
}
