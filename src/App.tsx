import { useState, useEffect } from 'react'
import Navbar from './components/layout/Navbar'
import HeroSection from './components/sections/HeroSection'
import ServicesSection from './components/sections/ServicesSection'
import PersonalBrandSection from './components/sections/PersonalBrandSection'
import SuccessCasesSection from './components/sections/SuccessCasesSection'
import ContactSection from './components/sections/ContactSection'
import FloatingContact from './components/ui/FloatingContact'
import ParticleBackground from './components/three/ParticleBackground'
import LoadingScreen from './components/ui/LoadingScreen'
import { useReducedMotion } from './hooks/useReducedMotion'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const prefersReducedMotion = useReducedMotion()

  // 模拟加载
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className="min-h-screen bg-cosmic-black overflow-hidden">
      {/* Three.js粒子背景 */}
      {!prefersReducedMotion && <ParticleBackground />}

      {/* 导航栏 */}
      <Navbar />

      {/* 主要内容区域 */}
      <main className="relative z-10">
        <HeroSection />
        <ServicesSection />
        <PersonalBrandSection />
        <SuccessCasesSection />
        <ContactSection />
      </main>

      {/* 浮动联系按钮 */}
      <FloatingContact />

      {/* 页脚 */}
      <footer className="section-container border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="paragraph-sm text-medium-gray">
            © {new Date().getFullYear()} AI实操教练Kevin. 保留所有权利。
          </p>
          <p className="paragraph-sm text-medium-gray mt-2">
            微信: Guangzhou_Kevin
          </p>
          <div className="mt-4 flex justify-center space-x-4">
            <a
              href="https://my.feishu.cn/wiki/Y5btw6WKzi47kpkV4aWcW4Eonpf"
              target="_blank"
              rel="noopener noreferrer"
              className="paragraph-sm text-cyber-teal hover:text-neon-purple transition-colors"
            >
              AI知识库
            </a>
            <a
              href="#contact"
              className="paragraph-sm text-cyber-teal hover:text-neon-purple transition-colors"
            >
              隐私政策
            </a>
            <a
              href="#contact"
              className="paragraph-sm text-cyber-teal hover:text-neon-purple transition-colors"
            >
              服务条款
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
