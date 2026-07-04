import { lazy, Suspense } from 'react';
import DepartureGateHero from '../components/DepartureGateHero';
import FlightPathStrip from '../components/FlightPathStrip';
import { useDeferredRender } from '../utils/useDeferredRender';

const HomeDeferredContent = lazy(() => import('./HomeDeferredContent'));

export default function HomePage() {
  const loadDeferredContent = useDeferredRender({
    desktopDelay: 1200,
    mobileDelay: 2400,
    idleTimeout: 5000,
  });

  return (
    <>
      <DepartureGateHero />
      <FlightPathStrip />
      {loadDeferredContent && (
        <Suspense fallback={null}>
          <HomeDeferredContent />
        </Suspense>
      )}
    </>
  );
}
