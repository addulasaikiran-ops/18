import gsap from 'gsap'

export function createGrowthTimeline({ state, camera, controls }) {
  const timeline = gsap.timeline({ paused: true })
  const cameraTarget = { x: 0, y: 7.3, z: 15.5 }
  timeline.to(state, { progress: 5, duration: 5, ease: 'none', onUpdate: () => {} }, 0)
  timeline.to(cameraTarget, {
    x: 0, y: 7.0, z: 14.4, duration: 10, ease: 'power2.inOut',
    onUpdate: () => camera.position.set(cameraTarget.x, cameraTarget.y, cameraTarget.z)
  }, 0)
  timeline.to(state, { progress: 10, duration: 5, ease: 'none' }, 5)
  timeline.to(state, { progress: 16, duration: 6, ease: 'none' }, 10)
  timeline.to(state, { progress: 23, duration: 7, ease: 'none' }, 16)
  timeline.to(state, { progress: 27, duration: 4, ease: 'power2.out' }, 23)
  timeline.to(state, { progress: 30, duration: 3, ease: 'power1.inOut' }, 27)
  timeline.eventCallback('onUpdate', () => {
    if (controls.current) controls.current.target.set(0, 3.15, 0)
    camera.lookAt(0, 3.15, 0)
  })
  return timeline
}

export function getInitialTimelineState() {
  const params = new URLSearchParams(window.location.search)
  const seek = Number(params.get('seek'))
  const pause = params.has('pause')
  return { seek: Number.isFinite(seek) ? Math.max(0, Math.min(30, seek)) : 0, pause }
}