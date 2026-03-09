import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'

interface LoadingScreenProps {
  message?: string
  progress?: number
}

export default function LoadingScreen({
  message = '正在加载未来科技体验...',
  progress
}: LoadingScreenProps) {
  const [dots, setDots] = useState('')

  // 动态加载点效果
  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => {
        if (prev.length >= 3) return ''
        return prev + '.'
      })
    }, 300)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cosmic-black">
      {/* 背景渐变 */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight-purple/20 to-cosmic-black" />

      {/* 加载内容 */}
      <div className="relative z-10 flex flex-col items-center space-y-8">
        {/* Logo/品牌 */}
        <div className="text-center">
          <h1 className="heading-1 mb-2">AI实操教练Kevin</h1>
          <p className="paragraph text-glow-purple">从AI小白到超级个体</p>
        </div>

        {/* 加载动画 */}
        <div className="relative">
          {/* 外层光环 */}
          <div className="absolute -inset-4 animate-spin-slow rounded-full border-4 border-transparent border-t-quantum-purple/30 border-r-neon-purple/20" />

          {/* 中间加载器 */}
          <div className="relative">
            <Loader2 className="w-16 h-16 text-quantum-purple animate-spin" />

            {/* 内圈 */}
            <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-transparent border-b-cyber-teal/50 border-l-energy-pink/30" />
          </div>

          {/* 粒子效果 */}
          <div className="absolute -inset-8">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-cyber-teal rounded-full animate-pulse"
                style={{
                  left: `${50 + 40 * Math.cos((i * Math.PI * 2) / 12)}%`,
                  top: `${50 + 40 * Math.sin((i * Math.PI * 2) / 12)}%`,
                  animationDelay: `${i * 100}ms`,
                }}
              />
            ))}
          </div>
        </div>

        {/* 加载信息 */}
        <div className="text-center space-y-4">
          <p className="paragraph text-light-gray">
            {message}
            <span className="inline-block w-8">{dots}</span>
          </p>

          {/* 进度条 */}
          {progress !== undefined && (
            <div className="w-64 h-2 bg-universe-blue rounded-full overflow-hidden">
              <div
                className="h-full bg-primary-gradient transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}

          {/* 提示 */}
          <p className="paragraph-sm text-medium-gray max-w-md">
            正在初始化Three.js粒子系统...
            <br />
            如果加载时间过长，请检查网络连接或刷新页面。
          </p>
        </div>

        {/* 性能提示 */}
        <div className="mt-8 p-4 border border-white/10 rounded-lg backdrop-blur-sm">
          <p className="paragraph-sm text-sun-yellow">
            💡 提示：如果设备性能较低，会自动调整特效复杂度以保证流畅体验。
          </p>
        </div>
      </div>

      {/* 底部版权 */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <p className="paragraph-sm text-medium-gray">
          © {new Date().getFullYear()} AI实操教练Kevin
        </p>
      </div>
    </div>
  )
}