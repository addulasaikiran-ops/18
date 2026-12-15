import * as THREE from 'three'

export function createTextAtlas(phrase = 'TEJU18') {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 256
  const ctx = canvas.getContext('2d', { alpha: true })
  if (!ctx) throw new Error('Canvas 2D context unavailable for the typography atlas')
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '600 154px Georgia, "Times New Roman", serif'
  ctx.fillStyle = '#ffffff'
  ctx.shadowColor = 'rgba(255,255,255,.2)'
  ctx.shadowBlur = 3
  ctx.fillText(phrase, canvas.width / 2, canvas.height / 2 + 5, 940)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.generateMipmaps = true
  texture.needsUpdate = true
  return texture
}