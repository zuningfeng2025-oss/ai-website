import { useState, useEffect } from 'react'

type ExtendedNavigator = Navigator & {
  deviceMemory?: number
  connection?: {
    effectiveType?: string
  }
}

/**
 * 检测用户是否偏好减少动效
 * 遵循 prefers-reduced-motion 媒体查询
 */
export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    // 监听变化
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches)
    }

    // 现代浏览器使用 addEventListener
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange)
      return () => mediaQuery.removeEventListener('change', handleChange)
    } else {
      // 兼容旧版浏览器
      mediaQuery.addListener(handleChange)
      return () => mediaQuery.removeListener(handleChange)
    }
  }, [])

  return prefersReducedMotion
}

/**
 * 检测设备性能，决定是否启用复杂特效
 * 基于网络连接类型、设备内存等指标
 */
export function usePerformanceMode(): 'high' | 'medium' | 'low' {
  const [performanceMode] = useState<'high' | 'medium' | 'low'>(() => {
    const nav = navigator as ExtendedNavigator
    const memory = nav.deviceMemory
    const effectiveType = nav.connection?.effectiveType ?? ''
    const hasLowMemory = typeof memory === 'number' ? memory < 4 : false
    const hasSlowConnection = ['slow-2g', '2g', '3g'].includes(effectiveType)
    const hasFewCores = navigator.hardwareConcurrency
      ? navigator.hardwareConcurrency < 4
      : false

    if (hasLowMemory || hasSlowConnection || hasFewCores) {
      return 'low'
    }

    if (typeof memory === 'number' && memory >= 4 && memory < 8) {
      return 'medium'
    }

    return 'high'
  })

  return performanceMode
}

/**
 * 检测是否支持WebGL
 */
export function useWebGLSupport(): boolean {
  const [supportsWebGL] = useState(() => {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    return !!gl
  })

  return supportsWebGL
}

/**
 * 综合特效控制hook
 */
export function useEffectsControl() {
  const prefersReducedMotion = useReducedMotion()
  const performanceMode = usePerformanceMode()
  const supportsWebGL = useWebGLSupport()

  const shouldShowParticles = !prefersReducedMotion && supportsWebGL && performanceMode !== 'low'
  const particleCount = performanceMode === 'high' ? 2000 : performanceMode === 'medium' ? 1000 : 500
  const shouldShowComplexAnimations = !prefersReducedMotion && performanceMode !== 'low'

  return {
    prefersReducedMotion,
    performanceMode,
    supportsWebGL,
    shouldShowParticles,
    particleCount,
    shouldShowComplexAnimations,
  }
}
