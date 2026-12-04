// Loads canonical GLSL files over HTTP; keeps an inline fallback for file:// usage.

const FALLBACK_VERTEX = `#version 300 es
precision highp float;
void main() {
  vec2 pos = vec2(
    float((gl_VertexID & 1) << 2) - 1.0,
    float((gl_VertexID & 2) << 1) - 1.0
  );
  gl_Position = vec4(pos, 0.0, 1.0);
}`;

async function fetchShaderText(relativePath) {
  const response = await fetch(relativePath, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`Failed to load shader ${relativePath}: HTTP ${response.status}`);
  }
  return response.text();
}

export async function loadShaderSources() {
  const [vertexSource, fragmentSource] = await Promise.all([
    fetchShaderText('./shaders/fullscreen.vert.glsl').catch(() => FALLBACK_VERTEX),
    fetchShaderText('./shaders/dither-tide.frag.glsl'),
  ]);
  return { vertexSource, fragmentSource };
}
