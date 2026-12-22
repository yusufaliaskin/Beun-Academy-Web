import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import type { ScreenItem } from '../types';
import { IPhoneModel } from './IPhoneModel';

interface IPhoneSceneProps {
  screen: ScreenItem;
  scrollProgress: number;
  allowParallax: boolean;
}

export function IPhoneScene({
  screen,
  scrollProgress,
  allowParallax,
}: IPhoneSceneProps) {
  const rigRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!rigRef.current) return;
    const dt = Math.min(delta, 0.05);
    const lerpFactor = 1 - Math.exp(-5 * dt);

    // Steady hero angle (never continuously spinning) + restrained desktop mouse parallax
    const baseRotY = -0.22;
    const baseRotX = 0.04;
    const pointerX = allowParallax ? state.pointer.x * 0.12 : 0;
    const pointerY = allowParallax ? -state.pointer.y * 0.08 : 0;
    const scrollRotY = scrollProgress * 0.18;

    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      baseRotY + pointerX + scrollRotY,
      lerpFactor,
    );
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      baseRotX + pointerY,
      lerpFactor,
    );
    rigRef.current.position.y = THREE.MathUtils.lerp(
      rigRef.current.position.y,
      0.08 - scrollProgress * 0.18,
      lerpFactor,
    );
  });

  return (
    <>
      {/* Clean studio lighting — zero external HDR fetches */}
      <ambientLight intensity={1.1} color="#f8fafc" />
      <directionalLight
        position={[4.5, 6, 5.5]}
        intensity={1.7}
        color="#ffffff"
      />
      <directionalLight
        position={[-4.5, 2.5, 3]}
        intensity={0.9}
        color="#dbeafe"
      />
      <pointLight
        position={[0, -3.5, 2.5]}
        intensity={0.55}
        color="#e2e8f0"
      />

      <group ref={rigRef} rotation={[0.04, -0.22, 0]} position={[0, 0.08, 0]}>
        <IPhoneModel screen={screen} />
      </group>

      <ContactShadows
        position={[0, -2.55, 0]}
        opacity={0.28}
        scale={7.5}
        blur={2.4}
        far={5}
        color="#0f172a"
      />
    </>
  );
}
