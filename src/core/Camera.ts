import type { FederatedPointerEvent } from 'pixi.js';
import type { MapEngine } from './MapEngine';

const ZOOM_MIN = 0.1;
const ZOOM_MAX = 10;
const ZOOM_SPEED = 0.1;

export class Camera {
  private _engine: MapEngine;
  private _dragging = false;
  private _lastPos = { x: 0, y: 0 };

  zoom = 1;
  onZoomChange?: (zoom: number) => void;

  private _boundDown: (e: FederatedPointerEvent) => void;
  private _boundMove: (e: FederatedPointerEvent) => void;
  private _boundUp: () => void;
  private _boundWheel: (e: WheelEvent) => void;

  constructor(engine: MapEngine) {
    this._engine = engine;
    this._boundDown = this._onDown.bind(this);
    this._boundMove = this._onMove.bind(this);
    this._boundUp = this._onUp.bind(this);
    this._boundWheel = this._onWheel.bind(this);
  }

  init() {
    const stage = this._engine.app.stage;
    stage.on('pointerdown', this._boundDown);
    stage.on('pointermove', this._boundMove);
    stage.on('pointerup', this._boundUp);
    stage.on('pointerupoutside', this._boundUp);
    this._engine.app.canvas.addEventListener('wheel', this._boundWheel, { passive: false });
  }

  private _onDown(e: FederatedPointerEvent) {
    if (e.button !== 0 && e.button !== 1) return;
    this._dragging = true;
    this._lastPos.x = e.global.x;
    this._lastPos.y = e.global.y;
  }

  private _onMove(e: FederatedPointerEvent) {
    if (!this._dragging) return;
    const dx = e.global.x - this._lastPos.x;
    const dy = e.global.y - this._lastPos.y;
    this._engine.world.x += dx;
    this._engine.world.y += dy;
    this._lastPos.x = e.global.x;
    this._lastPos.y = e.global.y;
    this._redrawGrid();
  }

  private _onUp() {
    this._dragging = false;
  }

  private _onWheel(e: WheelEvent) {
    e.preventDefault();

    const dir = e.deltaY < 0 ? 1 : -1;
    const newZoom = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, this.zoom * (1 + dir * ZOOM_SPEED)));
    if (newZoom === this.zoom) return;

    const world = this._engine.world;
    const mx = e.offsetX;
    const my = e.offsetY;

    // Point under cursor before zoom
    const before = world.toLocal({ x: mx, y: my });

    this.zoom = newZoom;
    world.scale.set(this.zoom);

    // Point under cursor after zoom
    const after = world.toLocal({ x: mx, y: my });

    // Correct position so point stays under cursor
    world.x += (after.x - before.x) * this.zoom;
    world.y += (after.y - before.y) * this.zoom;

    this.onZoomChange?.(this.zoom);
    this._redrawGrid();
  }

  private _redrawGrid() {
    const s = this._engine.app.screen;
    this._engine.grid.draw(s.width, s.height, this.zoom);
  }

  destroy() {
    const stage = this._engine.app.stage;
    stage.off('pointerdown', this._boundDown);
    stage.off('pointermove', this._boundMove);
    stage.off('pointerup', this._boundUp);
    stage.off('pointerupoutside', this._boundUp);
    this._engine.app.canvas.removeEventListener('wheel', this._boundWheel);
  }
}
