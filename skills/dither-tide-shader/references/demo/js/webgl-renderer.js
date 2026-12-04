// Zero-dependency WebGL2 single-pass full-screen shader renderer.

const TARGET_LOGICAL_COLUMNS = 640.0;

export class BayerDriftRenderer {
  constructor(canvas, { vertexSource, fragmentSource }) {
    this.canvas = canvas;
    this.vertexSource = vertexSource;
    this.fragmentSource = fragmentSource;

    this.gl = null;
    this.program = null;
    this.vao = null;
    this.uniforms = {};

    this.pixelWidth = 1;
    this.pixelHeight = 1;
    this.dpr = 1;
    this.cellSize = 2;
    this.cellSizeOverride = null;
    this.contextLost = false;

    this._initContext();
    this._initProgram();
    this.resize();
  }

  _initContext() {
    const gl = this.canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });

    if (!gl) {
      throw new Error('WebGL2 is unavailable in this browser.');
    }

    this.gl = gl;
    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);

    this.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.contextLost = true;
    });

    this.canvas.addEventListener('webglcontextrestored', () => {
      this.contextLost = false;
      this._initProgram();
      this.resize();
    });
  }

  _compileShader(type, source) {
    const gl = this.gl;
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(`Shader compilation failed: ${log}`);
    }
    return shader;
  }

  _initProgram() {
    const gl = this.gl;
    const vert = this._compileShader(gl.VERTEX_SHADER, this.vertexSource);
    const frag = this._compileShader(gl.FRAGMENT_SHADER, this.fragmentSource);

    const program = gl.createProgram();
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);

    gl.deleteShader(vert);
    gl.deleteShader(frag);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(program);
      gl.deleteProgram(program);
      throw new Error(`Program link failed: ${log}`);
    }

    this.program = program;
    this.vao = gl.createVertexArray();
    gl.useProgram(program);
    gl.bindVertexArray(this.vao);

    this.uniforms = {
      uResolution: gl.getUniformLocation(program, 'uResolution'),
      uTime: gl.getUniformLocation(program, 'uTime'),
      uCellSize: gl.getUniformLocation(program, 'uCellSize'),
      uPointer: gl.getUniformLocation(program, 'uPointer'),
      uPointerVel: gl.getUniformLocation(program, 'uPointerVel'),
      uPointerEnergy: gl.getUniformLocation(program, 'uPointerEnergy'),
      uRippleOrigin: gl.getUniformLocation(program, 'uRippleOrigin'),
      uRippleAge: gl.getUniformLocation(program, 'uRippleAge'),
      uRippleAmp: gl.getUniformLocation(program, 'uRippleAmp'),
    };
  }

  computeCellSize(pixelWidth) {
    if (this.cellSizeOverride !== null) {
      return this.cellSizeOverride;
    }
    return Math.max(2.0, Math.floor(pixelWidth / TARGET_LOGICAL_COLUMNS + 0.5));
  }

  setCellSizeOverride(value) {
    if (value === null || value === undefined) {
      this.cellSizeOverride = null;
    } else {
      this.cellSizeOverride = Math.max(1.0, Math.min(10.0, Number(value)));
    }
    this.cellSize = this.computeCellSize(this.pixelWidth);
  }

  adjustCellSize(delta) {
    const current = this.cellSizeOverride ?? this.cellSize;
    this.setCellSizeOverride(Math.max(1, Math.min(8, Math.round(current + delta))));
  }

  resize() {
    if (!this.gl || this.contextLost) return false;
    const rect = this.canvas.getBoundingClientRect();
    const cssWidth = Math.max(1, rect.width || window.innerWidth);
    const cssHeight = Math.max(1, rect.height || window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pixelWidth = Math.max(1, Math.round(cssWidth * dpr));
    const pixelHeight = Math.max(1, Math.round(cssHeight * dpr));

    const changed = pixelWidth !== this.pixelWidth || pixelHeight !== this.pixelHeight;
    if (changed) {
      this.dpr = dpr;
      this.pixelWidth = pixelWidth;
      this.pixelHeight = pixelHeight;
      this.canvas.width = pixelWidth;
      this.canvas.height = pixelHeight;
    }

    this.cellSize = this.computeCellSize(this.pixelWidth);
    this.gl.viewport(0, 0, this.pixelWidth, this.pixelHeight);
    return changed;
  }

  render(timeSeconds, interactionState) {
    if (!this.gl || this.contextLost || !this.program) return;
    const gl = this.gl;
    const u = this.uniforms;

    gl.useProgram(this.program);
    gl.bindVertexArray(this.vao);

    gl.uniform2f(u.uResolution, this.pixelWidth, this.pixelHeight);
    gl.uniform1f(u.uTime, timeSeconds);
    gl.uniform1f(u.uCellSize, this.cellSize);

    if (interactionState) {
      gl.uniform2f(u.uPointer, interactionState.pointer[0], interactionState.pointer[1]);
      gl.uniform2f(u.uPointerVel, interactionState.pointerVel[0], interactionState.pointerVel[1]);
      gl.uniform1f(u.uPointerEnergy, interactionState.pointerEnergy);
      gl.uniform2f(u.uRippleOrigin, interactionState.rippleOrigin[0], interactionState.rippleOrigin[1]);
      gl.uniform1f(u.uRippleAge, interactionState.rippleAge);
      gl.uniform1f(u.uRippleAmp, interactionState.rippleAmp);
    } else {
      gl.uniform2f(u.uPointer, 0, 0);
      gl.uniform2f(u.uPointerVel, 0, 0);
      gl.uniform1f(u.uPointerEnergy, 0);
      gl.uniform2f(u.uRippleOrigin, 0, 0);
      gl.uniform1f(u.uRippleAge, 0);
      gl.uniform1f(u.uRippleAmp, 0);
    }

    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  destroy() {
    if (!this.gl) return;
    if (this.vao) this.gl.deleteVertexArray(this.vao);
    if (this.program) this.gl.deleteProgram(this.program);
  }
}
