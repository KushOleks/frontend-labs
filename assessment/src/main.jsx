import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import { TrafficLightsProvider } from './TrafficLightsContext';
import { AuthProvider } from './auth/AuthContext';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode><HashRouter useTransitions={false}><AuthProvider><TrafficLightsProvider><App /></TrafficLightsProvider></AuthProvider></HashRouter></StrictMode>,
);
