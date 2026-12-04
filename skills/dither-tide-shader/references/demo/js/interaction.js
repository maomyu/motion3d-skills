// Subtle, non-intrusive interactive fluid stir & thermal ripple controller.
// Remains strictly 0.0 during autonomous idle playback so the seamless 10s loop is untouched.

export class InteractionController {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.callbacks = callbacks;

    this.pointer = { x: 0, y: 0 };
    this.prevPointer = { x: 0, y: 0 };
    this.hasPointer = false;
    this.pointerVel = { x: 0, y: 0 };
    this.pointerEnergy = 0;
    this.isPointerDown = false;

    this.rippleOrigin = { x: 0, y: 0 };
    this.rippleAge = 0;
    this.rippleAmp = 0;

    this._onPointerMove = this._onPointerMove.bind(this);
    this._onPointerDown = this._onPointerDown.bind(this);
    this._onPointerUp = this._onPointerUp.bind(this);
    this._onPointerLeave = this._onPointerLeave.bind(this);
    this._onKeyDown = this._onKeyDown.bind(this);

    this._attach();
  }

  _toIsotropicUV(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    const minDim = Math.min(w, h);
    // Flip Y to match WebGL gl_FragCoord origin (bottom-left)
    const x = (clientX - rect.left - 0.5 * w) / minDim;
    const y = (0.5 * h - (clientY - rect.top)) / minDim;
    return { x, y };
  }

  _onPointerMove(e) {
    const uv = this._toIsotropicUV(e.clientX, e.clientY);
    if (!this.hasPointer) {
      this.pointer.x = uv.x;
      this.pointer.y = uv.y;
      this.prevPointer.x = uv.x;
      this.prevPointer.y = uv.y;
      this.hasPointer = true;
      return;
    }

    const dx = uv.x - this.pointer.x;
    const dy = uv.y - this.pointer.y;
    const speed = Math.hypot(dx, dy);

    this.prevPointer.x = this.pointer.x;
    this.prevPointer.y = this.pointer.y;
    this.pointer.x = uv.x;
    this.pointer.y = uv.y;

    const dragBoost = this.isPointerDown ? 1.85 : 1.0;
    this.pointerVel.x = this.pointerVel.x * 0.55 + Math.max(-0.25, Math.min(0.25, dx * 6.5 * dragBoost)) * 0.45;
    this.pointerVel.y = this.pointerVel.y * 0.55 + Math.max(-0.25, Math.min(0.25, dy * 6.5 * dragBoost)) * 0.45;
    this.pointerEnergy = Math.min(1.0, this.pointerEnergy + Math.min(0.45, speed * 9.0 * dragBoost));
  }

  _onPointerDown(e) {
    this.isPointerDown = true;
    const uv = this._toIsotropicUV(e.clientX, e.clientY);
    this.pointer.x = uv.x;
    this.pointer.y = uv.y;
    this.hasPointer = true;
    this.pointerEnergy = Math.min(1.0, this.pointerEnergy + 0.35);

    this.rippleOrigin.x = uv.x;
    this.rippleOrigin.y = uv.y;
    this.rippleAge = 0;
    this.rippleAmp = 0.85;
  }

  _onPointerUp() {
    this.isPointerDown = false;
  }

  _onPointerLeave() {
    this.isPointerDown = false;
    this.hasPointer = false;
  }

  _onKeyDown(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    switch (e.code) {
      case 'Space':
        e.preventDefault();
        this.callbacks.onTogglePause?.();
        break;
      case 'KeyR':
        this.callbacks.onReset?.();
        break;
      case 'ArrowLeft':
        this.callbacks.onStepTime?.(-0.5);
        break;
      case 'ArrowRight':
        this.callbacks.onStepTime?.(0.5);
        break;
      case 'BracketLeft':
        this.callbacks.onAdjustCellSize?.(-1);
        break;
      case 'BracketRight':
        this.callbacks.onAdjustCellSize?.(1);
        break;
      default:
        break;
    }
  }

  update(dt) {
    if (this.pointerEnergy > 0) {
      const decay = Math.exp(-dt * (this.isPointerDown ? 1.6 : 3.2));
      this.pointerEnergy *= decay;
      this.pointerVel.x *= Math.exp(-dt * 4.5);
      this.pointerVel.y *= Math.exp(-dt * 4.5);
      if (this.pointerEnergy < 0.0005) {
        this.pointerEnergy = 0;
        this.pointerVel.x = 0;
        this.pointerVel.y = 0;
      }
    }

    if (this.rippleAmp > 0) {
      this.rippleAge += dt;
      this.rippleAmp *= Math.exp(-dt * 2.1);
      if (this.rippleAmp < 0.0005) {
        this.rippleAmp = 0;
      }
    }
  }

  reset() {
    this.pointerEnergy = 0;
    this.pointerVel.x = 0;
    this.pointerVel.y = 0;
    this.rippleAmp = 0;
    this.rippleAge = 0;
  }

  getUniformState() {
    return {
      pointer: [this.pointer.x, this.pointer.y],
      pointerVel: [this.pointerVel.x, this.pointerVel.y],
      pointerEnergy: this.pointerEnergy,
      rippleOrigin: [this.rippleOrigin.x, this.rippleOrigin.y],
      rippleAge: this.rippleAge,
      rippleAmp: this.rippleAmp,
    };
  }

  _attach() {
    window.addEventListener('pointermove', this._onPointerMove, { passive: true });
    this.canvas.addEventListener('pointerdown', this._onPointerDown, { passive: true });
    window.addEventListener('pointerup', this._onPointerUp, { passive: true });
    window.addEventListener('pointercancel', this._onPointerUp, { passive: true });
    document.addEventListener('pointerleave', this._onPointerLeave, { passive: true });
    window.addEventListener('keydown', this._onKeyDown);
  }

  destroy() {
    window.removeEventListener('pointermove', this._onPointerMove);
    this.canvas.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('pointerup', this._onPointerUp);
    window.removeEventListener('pointercancel', this._onPointerUp);
    document.removeEventListener('pointerleave', this._onPointerLeave);
    window.removeEventListener('keydown', this._onKeyDown);
  }
}
