import { useState } from 'react';
import MapCanvas from './MapCanvas';
import Toolbar from './Toolbar';
import StatusBar from './StatusBar';

export default function App() {
  const [cursorX, setCursorX] = useState(0);
  const [cursorY, setCursorY] = useState(0);
  const [zoom, setZoom] = useState(1);

  return (
    <div id="app-layout">
      <Toolbar />
      <MapCanvas
        onCursorMove={(x, y) => {
          setCursorX(x);
          setCursorY(y);
        }}
        onZoomChange={(z) => setZoom(z)}
      />
      <StatusBar cursorX={cursorX} cursorY={cursorY} zoom={zoom} />
    </div>
  );
}
