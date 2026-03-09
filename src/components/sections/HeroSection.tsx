import { useEffect, useState } from 'react'
import { ArrowRight, Sparkles, Zap, Target } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffectsControl } from '../../hooks/useReducedMotion'

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [scrollProgress, setScrollProgress] = useState(0)
  const { shouldShowComplexAnimations } = useEffectsControl()

  // 鼠标位置跟踪
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({
        x: event.clientX / window.innerWidth,
        y: event.clientY / window.innerHeight,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // 滚动进度
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const heroHeight = document.getElementById('hero')?.offsetHeight || 800
      const progress = Math.min(scrollY / (heroHeight * 0.5), 1)
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleContactClick = () => {
    // 复制微信号
    navigator.clipboard.writeText('Guangzhou_Kevin')
      .then(() => {
        alert('微信号已复制到剪贴板：Guangzhou_Kevin')
      })
      .catch(() => {
        prompt('请手动复制微信号：', 'Guangzhou_Kevin')
      })
  }

  const heroItems = [
    { icon: <Sparkles />, text: '国产AI系统教学' },
    { icon: <Zap />, text: '工作效率提升60%' },
    { icon: <Target />, text: '副业变现实战' },
  ]

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        transform: `translateY(${scrollProgress * 20}px)`,
        opacity: 1 - scrollProgress * 0.3,
      }}
    >
      {/* 背景渐变 */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, #6C63FF20 0%, transparent 50%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-purple/10 via-transparent to-cosmic-black" />
      </div>

      {/* 内容 */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* 副标题 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 20 } : undefined}
          animate={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-cyber-teal animate-pulse" />
          <span className="paragraph-sm text-cyber-teal">
            🚀 专为职场白领设计的AI进阶计划
          </span>
        </motion.div>

        {/* 主标题 */}
        <motion.h1
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 30 } : undefined}
          animate={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="heading-1 mb-6"
        >
          从AI小白到
          <br />
          <span className="text-gradient">超级个体</span>
        </motion.h1>

        {/* 描述 */}
        <motion.p
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 20 } : undefined}
          animate={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="paragraph-lg max-w-3xl mx-auto mb-10"
        >
          9年互联网运营经验，带你系统掌握DeepSeek、Kimi等国产AI工具，
          运用CO-STAR心法精准提问，实现职场提效与副业创收。
        </motion.p>

        {/* 特色项 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 20 } : undefined}
          animate={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {heroItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg glass"
            >
              <div className="text-quantum-purple">{item.icon}</div>
              <span className="paragraph">{item.text}</span>
            </div>
          ))}
        </motion.div>

        {/* 行动按钮 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 20 } : undefined}
          animate={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <button
            onClick={handleContactClick}
            className="btn-primary group"
          >
            <span>立即咨询</span>
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => {
              const services = document.getElementById('services')
              services?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn-secondary"
          >
            查看服务详情
          </button>
        </motion.div>

        {/* 滚动提示 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0 } : undefined}
          animate={shouldShowComplexAnimations ? { opacity: 1 } : undefined}
          transition={{ duration: 1, delay: 0.6 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center">
            <span className="paragraph-sm text-medium-gray mb-2">向下滚动</span>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-quantum-purple rounded-full mt-2 animate-bounce-slow" />
            </div>
          </div>
        </motion.div>

        {/* 统计数据 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 30 } : undefined}
          animate={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-quantum-purple mb-2">9年</div>
            <p className="paragraph-sm text-medium-gray">互联网运营经验</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-cyber-teal mb-2">3个</div>
            <p className="paragraph-sm text-medium-gray">AI项目落地实战</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-energy-pink mb-2">60%</div>
            <p className="paragraph-sm text-medium-gray">工作效率提升</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-sun-yellow mb-2">1000+</div>
            <p className="paragraph-sm text-medium-gray">学员受益</p>
          </div>
        </motion.div>
      </div>

      {/* 装饰元素 */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-quantum-purple/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyber-teal/10 rounded-full blur-3xl" />

      {/* 鼠标跟随装饰 */}
      {shouldShowComplexAnimations && (
        <div
          className="fixed w-64 h-64 rounded-full border border-quantum-purple/30 pointer-events-none"
          style={{
            left: `calc(${mousePosition.x * 100}% - 8rem)`,
            top: `calc(${mousePosition.y * 100}% - 8rem)`,
            transition: 'transform 0.1s ease-out',
          }}
        />
      )}
    </section>
  )
}
