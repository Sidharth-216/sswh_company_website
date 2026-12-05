export interface ExperienceCapabilities {
  webgl: boolean
  reducedMotion: boolean
  lowPower: boolean
}

export function detectExperienceCapabilities(): ExperienceCapabilities {
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
  const webgl = Boolean(gl)

  let isSoftwareRenderer = false
  if (gl) {
    try {
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info')
      if (debugInfo) {
        const renderer = String(
          gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) ?? '',
        ).toLowerCase()
        isSoftwareRenderer =
          renderer.includes('swiftshader') ||
          renderer.includes('llvmpipe') ||
          renderer.includes('software')
      }
    } catch {
      // Ignore WebGL debug query restrictions
    }
  }

  const lowMemory =
    typeof navigator !== 'undefined' &&
    'deviceMemory' in navigator &&
    Number((navigator as { deviceMemory?: number }).deviceMemory ?? 8) <= 4
  const mobileViewport =
    typeof window !== 'undefined' && window.innerWidth < 768

  return {
    webgl,
    reducedMotion: window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches,
    lowPower: isSoftwareRenderer || lowMemory || mobileViewport,
  }
}
