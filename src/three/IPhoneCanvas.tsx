import { Component, useEffect, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import type { ScreenItem } from '../types';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { usePageVisibility } from '../hooks/usePageVisibility';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { IPhoneFallback2D } from './IPhoneFallback2D';
import { IPhoneScene } from './IPhoneScene';

interface CanvasErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  CanvasErrorBoundaryState
> {
  state: CanvasErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CanvasErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(): void {
    // Gracefully falls back to IPhoneFallback2D without crashing.
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const context =
      canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    return context !== null;
  } catch {
    return false;
  }
}

export interface IPhoneCanvasProps {
  screen: ScreenItem;
}

export default function IPhoneCanvas({ screen }: IPhoneCanvasProps) {
  const reducedMotion = useReducedMotion();
  const isVisible = usePageVisibility();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const scrollProgress = useScrollProgress(780);

  const [webglAvailable] = useState<boolean>(() => detectWebGLSupport());
  const [contextLost, setContextLost] = useState(false);
  const [canvasElement, setCanvasElement] = useState<HTMLCanvasElement | null>(
    null,
  );

  useEffect(() => {
    if (!canvasElement) return undefined;

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setContextLost(true);
    };

    canvasElement.addEventListener('webglcontextlost', handleContextLost, false);
    return () => {
      canvasElement.removeEventListener(
        'webglcontextlost',
        handleContextLost,
        false,
      );
    };
  }, [canvasElement]);

  if (reducedMotion || !webglAvailable || contextLost) {
    return <IPhoneFallback2D screen={screen} />;
  }

  return (
    <CanvasErrorBoundary fallback={<IPhoneFallback2D screen={screen} />}>
      <div
        data-testid="iphone-webgl-canvas"
        className="h-full w-full"
        role="img"
        aria-label={`BEÜN Academy ${screen.tabLabel} 3B telefon önizlemesi`}
      >
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.12, 7.6], fov: 38, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'default',
            preserveDrawingBuffer: true,
          }}
          frameloop={isVisible ? 'always' : 'never'}
          onCreated={({ gl }) => {
            setCanvasElement(gl.domElement);
          }}
        >
          <IPhoneScene
            screen={screen}
            scrollProgress={scrollProgress}
            allowParallax={isDesktop}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
