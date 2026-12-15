export const wordVertexShader = `
attribute vec3 aOpen;
attribute vec3 aClosed;
attribute vec3 aTangent;
attribute vec3 aNormal;
attribute vec3 aHinge;
attribute vec3 aColor;
attribute vec4 aUvRect;
attribute float aDelay;
attribute float aType;
attribute float aScale;
uniform float uTime;
uniform float uBreath;
varying vec2 vUv;
varying vec3 vColor;
varying float vFlight;
varying float vType;
void main() {
  float t = clamp((uTime - aDelay) / 0.24, 0.0, 1.0);
  float unfold = t * t * (3.0 - 2.0 * t);
  vec3 center = mix(aClosed, aOpen, unfold);
  vec3 tangent = normalize(aTangent);
  vec3 normal = normalize(aNormal);
  vec3 bitangent = normalize(cross(normal, tangent));
  vec2 glyph = position.xy * aScale;
  float angle = (1.0 - unfold) * 1.1 + sin(uTime * 2.1 + aDelay * 2.0) * 0.025 * unfold;
  vec2 folded = vec2(glyph.x * cos(angle) - glyph.y * sin(angle), glyph.x * sin(angle) + glyph.y * cos(angle));
  vec3 world = center + tangent * folded.x + bitangent * folded.y;
  world += normalize(aHinge) * sin(uBreath * 0.5 + aDelay) * 0.012 * unfold;
  world += normal * sin(uBreath + aDelay * 0.7) * 0.012 * unfold;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.0);
  vUv = aUvRect.xy + uv * aUvRect.zw;
  vColor = aColor;
  vFlight = 1.0 - unfold;
  vType = aType;
}
`
export const wordFragmentShader = `
uniform sampler2D uAtlas;
uniform float uTime;
varying vec2 vUv;
varying vec3 vColor;
varying float vFlight;
varying float vType;
void main() {
  vec2 atlasUv = gl_FrontFacing ? vUv : vec2(1.0 - vUv.x, vUv.y);
  float glyph = texture2D(uAtlas, atlasUv).a;
  if (glyph < 0.08) discard;
  vec3 electric = vType < 2.5 ? vec3(0.30, 1.0, 0.55) : vec3(1.0, 0.18, 0.56);
  vec3 color = mix(vColor, electric, vFlight * 0.88);
  float glow = vFlight * (0.55 + 0.45 * sin(uTime * 18.0));
  gl_FragColor = vec4(color * (0.82 + glow * 0.7), glyph);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`
export const glowFragmentShader = `
uniform sampler2D uAtlas;
uniform float uTime;
varying vec2 vUv;
varying vec3 vColor;
varying float vFlight;
varying float vType;
void main() {
  vec2 atlasUv = gl_FrontFacing ? vUv : vec2(1.0 - vUv.x, vUv.y);
  float glyph = texture2D(uAtlas, atlasUv).a;
  if (glyph < 0.12) discard;
  vec3 electric = vType < 2.5 ? vec3(0.22, 1.0, 0.48) : vec3(1.0, 0.08, 0.42);
  vec3 color = mix(vColor, electric, vFlight);
  float strength = (0.08 + vFlight * 0.55) * glyph;
  gl_FragColor = vec4(color * strength, strength);
}
`