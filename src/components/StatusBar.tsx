interface StatusBarProps {
  cursorX: number;
  cursorY: number;
  zoom: number;
}

export default function StatusBar({ cursorX, cursorY, zoom }: StatusBarProps) {
  return (
    <div id="status-bar">
      <div className="status-section">
        <span className="status-label">Cursor</span>
        <span className="status-value">{cursorX}, {cursorY}</span>
      </div>
      <div className="status-section">
        <span className="status-label">Zoom</span>
        <span className="status-value">{Math.round(zoom * 100)}%</span>
      </div>
      <div className="status-section">
        <span className="status-label">Mode</span>
        <span className="status-value status-mode">Select</span>
      </div>
    </div>
  );
}
