import { Container, Graphics } from 'pixi.js';
import type { MapEngine } from './MapEngine';

const GRID_COLOR = 0x2a2a4a;
const GRID_COLOR_MAJOR = 0x3a3a6a;
const GRID_STEP = 20;
const MAJOR_EVERY = 5;

export class Grid {
  container: Container;
  private _graphics: Graphics;
  private _engine?: MapEngine;

  constructor() {
    this.container = new Container();
    this._graphics = new Graphics();
    this.container.addChild(this._graphics);
  }

  init(engine: MapEngine) {
    this._engine = engine;
  }

  draw(screenW: number, screenH: number, zoom: number) {
    if (!this._engine) return;
    const g = this._graphics;
    g.clear();

    const world = this._engine.world;
    const topLeft = world.toLocal({ x: 0, y: 0 });
    const bottomRight = world.toLocal({ x: screenW, y: screenH });

    const step = GRID_STEP;
    const startX = Math.floor(topLeft.x / step) * step - step;
    const endX = Math.ceil(bottomRight.x / step) * step + step;
    const startY = Math.floor(topLeft.y / step) * step - step;
    const endY = Math.ceil(bottomRight.y / step) * step + step;

    const lineWidth = 0.5 / zoom;
    const majorWidth = 1 / zoom;

    // Draw all minor lines first, then major lines on top
    for (let x = startX; x <= endX; x += step) {
      const isMajor = Math.round(x / step) % MAJOR_EVERY === 0;
      g.moveTo(x, startY).lineTo(x, endY).stroke({
        color: isMajor ? GRID_COLOR_MAJOR : GRID_COLOR,
        width: isMajor ? majorWidth : lineWidth,
      });
    }

    for (let y = startY; y <= endY; y += step) {
      const isMajor = Math.round(y / step) % MAJOR_EVERY === 0;
      g.moveTo(startX, y).lineTo(endX, y).stroke({
        color: isMajor ? GRID_COLOR_MAJOR : GRID_COLOR,
        width: isMajor ? majorWidth : lineWidth,
      });
    }

    // Origin crosshair
    const cs = 30;
    const cw = 2 / zoom;
    g.moveTo(0, 0).lineTo(cs, 0).stroke({ color: 0xff4444, width: cw });
    g.moveTo(0, 0).lineTo(0, cs).stroke({ color: 0x44ff44, width: cw });
    g.circle(0, 0, 3 / zoom).fill(0xffffff);
  }
}
