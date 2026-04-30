import React, { useRef, useEffect } from 'react';
import { useBox } from '@react-three/cannon';
import { Coordinates } from 'react-three-map/maplibre';
import { useFrame } from '@react-three/fiber';

// Simple box-shaped car with keyboard controls (WASD / Arrow keys)
const Car = () => {
  // physics body: box dimensions (width, height, depth)
  const [ref, api] = useBox(() => ({
    mass: 500,
    position: [0, 0.5, 0],
    args: [2, 1, 4], // x,y,z size
  }));

  const keys = useRef({ ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false });

  // Listen for key events globally
  useEffect(() => {
    const down = (e) => {
      if (e.key in keys.current) keys.current[e.key] = true;
    };
    const up = (e) => {
      if (e.key in keys.current) keys.current[e.key] = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  // Update physics velocity each frame based on pressed keys
  useFrame(() => {
    const speed = 0.5; // meters per second per frame
    let vx = 0,
      vz = 0;
    if (keys.current.ArrowUp) vz -= speed;
    if (keys.current.ArrowDown) vz += speed;
    if (keys.current.ArrowLeft) vx -= speed;
    if (keys.current.ArrowRight) vx += speed;
    api.velocity.set(vx, 0, vz);
  });

  // Position the car at map centre (lat/lon) using Coordinates wrapper
  return (
    <Coordinates latitude={52.52} longitude={13.405} altitude={0}>
      <mesh ref={ref} castShadow receiveShadow>
        <boxGeometry args={[2, 1, 4]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    </Coordinates>
  );
};

export default Car;
