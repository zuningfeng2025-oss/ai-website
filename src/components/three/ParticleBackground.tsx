import { useEffect, useMemo, useRef } from 'react'
import { ParticleSystem } from '../../lib/three/particleSystem'
import type { ParticleSystemConfig } from '../../lib/three/particleSystem'
import { useEffectsControl } from '../../hooks/useReducedMotion'

export default function ParticleBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const particleSystemRef = useRef<ParticleSystem | null>(null)

  const { shouldShowParticles, particleCount, performanceMode } = useEffectsControl()
  const seededValue = (seed: number) => {
    const x = Math.sin(seed) * 10000
    return x - Math.floor(x)
  }
  const fallbackParticles = useMemo(
    () =>
      Array.from({ length: Math.min(particleCount, 100) }).map((_, index) => ({
        size: seededValue(index + 1) * 3 + 1,
        duration: seededValue(index + 2) * 20 + 10,
        delay: seededValue(index + 3) * 5,
        left: seededValue(index + 4) * 100,
        top: seededValue(index + 5) * 100,
        opacity: seededValue(index + 6) * 0.5 + 0.1,
      })),
    [particleCount]
  )

  useEffect(() => {
    if (!shouldShowParticles || !containerRef.current) return

    const isMobile = performanceMode === 'low' || window.innerWidth < 768

    const config: ParticleSystemConfig = {
      count: particleCount,
      size: isMobile ? 0.8 : 0.5,
      color: '#6C63FF',
      speed: isMobile ? 0.3 : 0.5,
      mouseRadius: isMobile ? 50 : 100,
      isMobile,
    }

    try {
      particleSystemRef.current = new ParticleSystem(containerRef.current, config)
    } catch (error) {
      console.error('Failed to initialize Three.js particle system:', error)
      // 降级为CSS粒子效果
      containerRef.current.innerHTML = ''
      containerRef.current.className = 'css-particles-fallback'
    }

    // 清理函数
    return () => {
      if (particleSystemRef.current) {
        particleSystemRef.current.dispose()
        particleSystemRef.current = null
      }
    }
  }, [shouldShowParticles, particleCount, performanceMode])

  // 如果不显示粒子，返回空
  if (!shouldShowParticles) {
    return null
  }

  return (
    <>
      {/* Three.js容器 */}
      <div
        ref={containerRef}
        className="fixed inset-0 z-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* CSS备用粒子效果（如果Three.js加载失败） */}
      <div className="css-particles-fallback fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-purple/10 to-cosmic-black" />

        {/* CSS粒子 */}
        {fallbackParticles.map((particle, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-quantum-purple/30"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animation: `float ${particle.duration}s ease-in-out ${particle.delay}s infinite`,
              opacity: particle.opacity,
            }}
          />
        ))}

        {/* 渐变覆盖层 */}
        <div className="absolute inset-0 bg-gradient-to-t from-cosmic-black via-transparent to-cosmic-black/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-cosmic-black via-transparent to-cosmic-black/50" />
      </div>

      {/* 性能提示 */}
      {performanceMode === 'low' && (
        <div className="fixed bottom-4 left-4 z-10 pointer-events-none">
          <div className="glass rounded-lg px-3 py-2">
            <p className="paragraph-sm text-sun-yellow">
              ⚡ 性能模式：已优化特效以保证流畅体验
            </p>
          </div>
        </div>
      )}

    </>
  )
}
