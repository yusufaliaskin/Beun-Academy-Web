import { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import type { ScreenItem } from '../types';
import {
  createMockupScreenTexture,
  loadRealScreenTexture,
} from './createScreenTexture';

interface IPhoneModelProps {
  screen: ScreenItem;
}

function createRoundedRectShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

export function IPhoneModel({ screen }: IPhoneModelProps) {
  const [loadedTexture, setLoadedTexture] = useState<THREE.Texture | null>(
    null,
  );

  // Dimensions tuned to exact 9:19.5 smartphone proportions
  const bodyW = 2.16;
  const bodyH = 4.48;
  const bodyD = 0.22;
  const screenW = 1.94;
  const screenH = 4.20;

  const bodyGeometry = useMemo(() => {
    const shape = createRoundedRectShape(bodyW, bodyH, 0.34);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: bodyD,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.035,
      bevelSegments: 5,
      curveSegments: 20,
    });
    geo.center();
    return geo;
  }, []);

  const bezelGeometry = useMemo(() => {
    const shape = createRoundedRectShape(bodyW - 0.08, bodyH - 0.08, 0.3);
    const geo = new THREE.ShapeGeometry(shape, 20);
    return geo;
  }, []);

  const screenGeometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(screenW, screenH);
    return geo;
  }, []);

  const islandGeometry = useMemo(() => {
    const shape = createRoundedRectShape(0.56, 0.145, 0.072);
    return new THREE.ShapeGeometry(shape, 14);
  }, []);

  const sideButtonGeo = useMemo(
    () => new THREE.BoxGeometry(0.035, 0.56, 0.06),
    [],
  );
  const volumeButtonGeo = useMemo(
    () => new THREE.BoxGeometry(0.035, 0.34, 0.06),
    [],
  );

  const frameMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#b8c0cc',
        metalness: 0.88,
        roughness: 0.26,
      }),
    [],
  );

  const backBezelMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#0f172a',
        metalness: 0.25,
        roughness: 0.18,
      }),
    [],
  );

  const islandMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#05070c',
      }),
    [],
  );

  useEffect(() => {
    return () => {
      bodyGeometry.dispose();
      bezelGeometry.dispose();
      screenGeometry.dispose();
      islandGeometry.dispose();
      sideButtonGeo.dispose();
      volumeButtonGeo.dispose();
      frameMaterial.dispose();
      backBezelMaterial.dispose();
      islandMaterial.dispose();
    };
  }, [
    bodyGeometry,
    bezelGeometry,
    screenGeometry,
    islandGeometry,
    sideButtonGeo,
    volumeButtonGeo,
    frameMaterial,
    backBezelMaterial,
    islandMaterial,
  ]);

  useEffect(() => {
    let active = true;
    let activeTex: THREE.Texture | null = null;

    const applyMockup = () => {
      const tex = createMockupScreenTexture(screen);
      if (!active) {
        tex.dispose();
        return;
      }
      activeTex = tex;
      setLoadedTexture(tex);
    };

    if (screen.assetType === 'real_screenshot' && screen.imageSrc) {
      loadRealScreenTexture(
        screen.imageSrc,
        (tex) => {
          if (!active) {
            tex.dispose();
            return;
          }
          activeTex = tex;
          setLoadedTexture(tex);
        },
        applyMockup,
      );
    } else {
      applyMockup();
    }

    return () => {
      active = false;
      activeTex?.dispose();
    };
  }, [screen]);

  const frontZ = bodyD / 2 + 0.041;

  return (
    <group>
      {/* Titanium brushed metallic body */}
      <mesh
        geometry={bodyGeometry}
        material={frameMaterial}
        castShadow
        receiveShadow
      />

      {/* Side power button */}
      <mesh
        geometry={sideButtonGeo}
        material={frameMaterial}
        position={[bodyW / 2 + 0.04, 0.56, 0]}
      />

      {/* Volume up / down buttons */}
      <mesh
        geometry={volumeButtonGeo}
        material={frameMaterial}
        position={[-bodyW / 2 - 0.04, 0.72, 0]}
      />
      <mesh
        geometry={volumeButtonGeo}
        material={frameMaterial}
        position={[-bodyW / 2 - 0.04, 0.24, 0]}
      />

      {/* Thin dark glass front bezel */}
      <mesh
        geometry={bezelGeometry}
        material={backBezelMaterial}
        position={[0, 0, frontZ]}
      />

      {/* Crisp screen plane (toneMapped={false} keeps UI colors razor accurate) */}
      {loadedTexture && (
        <mesh geometry={screenGeometry} position={[0, 0, frontZ + 0.004]}>
          <meshBasicMaterial
            map={loadedTexture}
            toneMapped={false}
          />
        </mesh>
      )}

      {/* Subtle Dynamic Island pill */}
      <mesh
        geometry={islandGeometry}
        material={islandMaterial}
        position={[0, screenH / 2 - 0.16, frontZ + 0.008]}
      />
    </group>
  );
}
