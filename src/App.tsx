import { MapCanvas } from './components/MapCanvas';
// import Toolbar from './components/Toolbar';
// import StatusBar from './components/StatusBar';

export default function App() {

  return (
    <div id="app-layout">
      {/* <Toolbar /> */}
      <MapCanvas/>
      {/* <StatusBar cursorX={cursorX} cursorY={cursorY} zoom={zoom} /> */}
    </div>
  );
}