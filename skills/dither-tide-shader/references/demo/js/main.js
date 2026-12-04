import { loadShaderSources } from './shader-loader.js';
import { BayerDriftRenderer } from './webgl-renderer.js';
import { InteractionController } from './interaction.js';

const LOOP_DURATION = 10.0;

async function init() {
  const canvas = document.getElementById('bayer-canvas');
  if (!canvas) return;

  const sources = await loadShaderSources();
  const renderer = new BayerDriftRenderer(canvas, sources);

  let simTime = 0.0;
  let paused = false;
  let rafId = null;
  let lastFrameMs = performance.now();

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let timeScale = reducedMotionQuery.matches ? 0.15 : 1.0;

  reducedMotionQuery.addEventListener?.('change', (e) => {
    timeScale = e.matches ? 0.15 : 1.0;
  });

  const renderNow = () => {
    renderer.render(simTime, interaction.getUniformState());
  };

  const interaction = new InteractionController(canvas, {
    onTogglePause() {
      paused = !paused;
      lastFrameMs = performance.now();
      if (!paused) startLoop();
    },
    onReset() {
      simTime = 0.0;
      interaction.reset();
      renderNow();
    },
    onStepTime(delta) {
      simTime = ((simTime + delta) % LOOP_DURATION + LOOP_DURATION) % LOOP_DURATION;
      renderNow();
    },
    onAdjustCellSize(delta) {
      renderer.adjustCellSize(delta);
      renderNow();
    },
  });

  function frame(nowMs) {
    rafId = null;
    if (document.hidden) return;

    const dt = Math.min(0.05, Math.max(0, (nowMs - lastFrameMs) * 0.001));
    lastFrameMs = nowMs;

    if (!paused) {
      simTime = (simTime + dt * timeScale) % LOOP_DURATION;
    }

    interaction.update(dt);
    renderNow();

    rafId = requestAnimationFrame(frame);
  }

  function startLoop() {
    if (rafId === null && !document.hidden) {
      lastFrameMs = performance.now();
      rafId = requestAnimationFrame(frame);
    }
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  // Responsive DPR-aware resize via ResizeObserver
  const resizeObserver = new ResizeObserver(() => {
    renderer.resize();
    renderNow();
  });
  resizeObserver.observe(canvas);
  window.addEventListener('resize', () => {
    renderer.resize();
    renderNow();
  });

  // Pause GPU work when tab is backgrounded
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopLoop();
    } else {
      lastFrameMs = performance.now();
      renderNow();
      startLoop();
    }
  });

  // Expose deterministic control API for verification & inspection
  window.__bayerDrift = {
    setTime(seconds) {
      paused = true;
      simTime = ((Number(seconds) % LOOP_DURATION) + LOOP_DURATION) % LOOP_DURATION;
      interaction.reset();
      renderNow();
    },
    play() {
      paused = false;
      startLoop();
    },
    pause() {
      paused = true;
      renderNow();
    },
    setCellSize(px) {
      renderer.setCellSizeOverride(px);
      renderNow();
    },
    getState() {
      return {
        time: simTime,
        paused,
        resolution: [renderer.pixelWidth, renderer.pixelHeight],
        cellSize: renderer.cellSize,
        dpr: renderer.dpr,
      };
    },
  };

  // Initial synchronous frame + start 60fps seamless loop
  renderNow();
  startLoop();
}

init().catch((err) => {
  console.error('[Dither Tide] Initialization failed:', err);
});
