import { Application, Container } from 'pixi.js';
import { Grid } from './Grid';
import { Camera } from './Camera';

export class MapEngine {
  app: Application;
  world!: Container;
  grid!: Grid;
  camera!: Camera;

  private _onCursorMove?: (x: number, y: number) => void;
  private _destroyed = false;

  constructor() {
    this.app = new Application();
  }

  async init(container: HTMLDivElement) {
    await this.app.init({
      background: '#1a1a2e',
      resizeTo: container,
      antialias: true,
      autoDensity: true,
      resolution: window.devicePixelRatio || 1,
    });

    // Guard against StrictMode double-init
    if (this._destroyed) return;

    container.appendChild(this.app.canvas);

    // World container — all map content lives here
    this.world = new Container();
    this.app.stage.addChild(this.world);

    // Grid background
    this.grid = new Grid();
    this.grid.init(this);
    this.world.addChild(this.grid.container);

    // Camera controls (pan/zoom)
    this.camera = new Camera(this);
    this.camera.init();

    // Track cursor position in world coordinates
    this.app.stage.eventMode = 'static';
    this.app.stage.hitArea = this.app.screen;
    this.app.stage.on('pointermove', (e) => {
      const worldPos = this.world.toLocal(e.global);
      this._onCursorMove?.(
        Math.round(worldPos.x),
        Math.round(worldPos.y)
      );
    });

    // Initial grid draw
    this.grid.draw(this.app.screen.width, this.app.screen.height, this.camera.zoom);
  }

  onCursorMove(cb: (x: number, y: number) => void) {
    this._onCursorMove = cb;
  }

  onZoomChange(cb: (zoom: number) => void) {
    if (this.camera) this.camera.onZoomChange = cb;
  }

  destroy() {
    this._destroyed = true;
    this.camera?.destroy();
    this.app.destroy(true, { children: true });
  }
}
