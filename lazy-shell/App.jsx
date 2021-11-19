import { lazy, Suspense, useState } from 'react';
import ErrorBoundary from './ErrorBoundary.jsx';

const HeavyChart = lazy(() =>
  new Promise((resolve) => {
    setTimeout(() => resolve(import('../chunks/HeavyChart.jsx')), 600);
  }).then((m) => ({ default: m.default }))
);

const BrokenPanel = lazy(() => import('../chunks/BrokenPanel.jsx'));

export default function App() {
  const [show, setShow] = useState('chart');

  return (
    <div style={{ fontFamily: 'system-ui', margin: '1rem' }}>
      <h1>Suspense + lazy</h1>
      <button type="button" onClick={() => setShow('chart')}>
        chart
      </button>
      <button type="button" onClick={() => setShow('broken')}>
        broken
      </button>
      <ErrorBoundary>
        <Suspense fallback={<p>загрузка чанка…</p>}>
          {show === 'chart' ? <HeavyChart /> : <BrokenPanel />}
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}