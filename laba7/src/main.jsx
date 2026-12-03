import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { TrafficLightsProvider } from './TrafficLightsContext';
import { AuthProvider } from './auth/AuthContext';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode><BrowserRouter useTransitions={false}><AuthProvider><TrafficLightsProvider><App /></TrafficLightsProvider></AuthProvider></BrowserRouter></StrictMode>,
);
