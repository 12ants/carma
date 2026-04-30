import React, { useRef, useEffect } from 'react';
import Map from 'react-map-gl/maplibre';
import { Canvas } from 'react-three-map/maplibre';
import { Physics } from '@react-three/cannon';
import Car from './Car.jsx';

const INITIAL_VIEW = {
  latitude: 52.52,
  longitude: 13.405,
  zoom: 15,
  pitch: 45,
  bearing: 0,
};

const App = () => {
  const mapRef = useRef(null);

  // initialize OSMBuildings when the underlying map is ready
  const handleMapLoad = (event) => {
    const map = event.target; // maplibre-gl map instance
    const osmb = new OSMBuildings(map);
    // load building tiles (public anonymous endpoint)
    osmb.addGeoJSONTiles('https://{s}.data.osmbuildings.org/0.2/anonymous/tile/{z}/{x}/{y}.json');
  };

  return (
    <Map
      ref={mapRef}
      initialViewState={INITIAL_VIEW}
      mapStyle="https://basemaps.cartocdn.com/gl/positron-gl-style/style.json"
      onLoad={handleMapLoad}
      style={{ width: '100%', height: '100%' }}
    >
      {/* Three.js scene anchored to the map */}
      <Canvas latitude={INITIAL_VIEW.latitude} longitude={INITIAL_VIEW.longitude} altitude={0} frameloop="always" overlay>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={0.8} castShadow />
        {/* ground plane for physics */}
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[200, 200]} />
          <meshStandardMaterial color="#555" />
        </mesh>
        <Physics>
          <Car />
        </Physics>
      </Canvas>
    </Map>
  );
};

export default App;
