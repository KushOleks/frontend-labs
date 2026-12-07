import { createContext, useContext, useEffect, useReducer, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { listTrafficLights, updateTrafficLightState } from './api/trafficLightsApi';

export const cycle = ['red', 'yellow', 'green', 'yellow'];
const TrafficLightsContext = createContext(null);

export function useTrafficLights() {
  const value = useContext(TrafficLightsContext);
  if (!value) throw new Error('useTrafficLights requires TrafficLightsProvider');
  return value;
}

export const F1_COLUMNS = 5;
const idleF1 = { phase: 'idle', litColumns: 0 };

function signalReducer(state, action) {
  const { f1 } = state;
  if (action.type === 'resetF1') return { ...state, f1: idleF1 };

  if (action.type === 'startF1' && cycle[state.phaseIndex] !== 'green'
      && (f1.phase === 'idle' || f1.phase === 'started')) {
    return { ...state, f1: { phase: 'countdown', litColumns: 1 } };
  }
  if (action.type === 'advanceF1' && f1.phase === 'countdown') {
    const litColumns = f1.litColumns + 1;
    return { ...state, f1: { phase: litColumns === F1_COLUMNS ? 'hold' : 'countdown', litColumns } };
  }
  if (action.type === 'lightsOut' && f1.phase === 'hold') {
    return { ...state, f1: { phase: 'started', litColumns: 0 } };
  }
  if (action.type !== 'advance' && action.type !== 'setPhase') return state;

  const phaseIndex = action.type === 'advance'
    ? (state.phaseIndex + 1) % cycle.length
    : action.phaseIndex;
  return {
    phaseIndex,
    f1: cycle[phaseIndex] === 'green' ? idleF1 : f1,
  };
}

export function TrafficLightsProvider({ children }) {
  const [{ phaseIndex, f1 }, dispatchSignal] = useReducer(signalReducer, {
    phaseIndex: 0,
    f1: idleF1,
  });
  const [isAutomatic, setIsAutomatic] = useState(false);
  const [direction, setDirection] = useState('vertical');
  const [intervalMs, setIntervalMs] = useState(1500);
  const [counts, setCounts] = useState({ red: 0, yellow: 0, green: 0 });
  const currentSignal = cycle[phaseIndex];
  const isF1Locked = currentSignal === 'green';
  const [serverTrafficLights, setServerTrafficLights] = useState([]);
  const [load, setLoad] = useState({ status: 'loading' });
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [save, setSave] = useState({ status: 'idle' });
  const saving = useRef(false);
  const savedSignal = serverTrafficLights.find(record => record.id === 'main')?.currentSignal;

  useEffect(() => {
    const controller = new AbortController();

    async function loadTrafficLights() {
      try {
        const records = await listTrafficLights({ signal: controller.signal });
        if (controller.signal.aborted) return;
        const main = records.find(record => record?.id === 'main');
        const phase = cycle.indexOf(main?.currentSignal);
        if (phase < 0) throw new Error('Запис main відсутній або має некоректний сигнал.');
        setServerTrafficLights(records);
        dispatchSignal({ type: 'setPhase', phaseIndex: phase });
        setLoad({ status: 'success' });
      } catch (error) {
        if (!controller.signal.aborted) setLoad({ status: 'error', error: error.message });
      }
    }

    loadTrafficLights();
    return () => controller.abort();
  }, [loadAttempt]);

  function reloadTrafficLights() {
    setLoad({ status: 'loading' });
    setLoadAttempt(attempt => attempt + 1);
  }

  async function saveCurrentSignal() {
    if (saving.current || load.status !== 'success') return;
    saving.current = true;
    setSave({ status: 'saving' });
    try {
      const record = await updateTrafficLightState('main', currentSignal);
      if (record?.id !== 'main' || record.currentSignal !== currentSignal) {
        throw new Error('Сервер повернув неочікуваний запис.');
      }
      setServerTrafficLights(records => records.map(item => item.id === record.id ? record : item));
      setSave({ status: 'success' });
    } catch (error) {
      setSave({ status: 'error', error: error.message });
    } finally {
      saving.current = false;
    }
  }

  useEffect(() => {
    if (!isAutomatic || load.status === 'loading') return;
    const timerId = setInterval(() => {
      dispatchSignal({ type: 'advance' });
    }, intervalMs);
    // Очищаємо саме ресурс цього запуску ефекту при зміні режиму/інтервалу й демонтуванні.
    return () => clearInterval(timerId);
  }, [isAutomatic, intervalMs, load.status]);

  function selectSignal(color) {
    if (isAutomatic || load.status === 'loading') return;
    // Ручний жовтий завжди означає фазу 1: наступною буде зелена.
    dispatchSignal({ type: 'setPhase', phaseIndex: cycle.indexOf(color) });
    setCounts(previous => ({ ...previous, [color]: previous[color] + 1 }));
  }

  const value = { phaseIndex, currentSignal, f1, isF1Locked, dispatchSignal, isAutomatic, setIsAutomatic,
    direction, setDirection, intervalMs, setIntervalMs, counts, selectSignal, load, save, savedSignal, reloadTrafficLights, saveCurrentSignal };
  return <TrafficLightsContext.Provider value={value}>{children}</TrafficLightsContext.Provider>;
}
TrafficLightsProvider.propTypes = { children: PropTypes.node.isRequired };
