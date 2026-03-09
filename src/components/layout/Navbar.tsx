import { useState, useEffect } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import { useScrollPosition, useScrollSpy } from '../../hooks/useScrollSpy'

const navItems = [
  { id: 'hero', label: '首页' },
  { id: 'services', label: '服务' },
  { id: 'personal', label: '关于我' },
  { id: 'cases', label: '成功案例' },
  { id: 'contact', label: '联系' },
]

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const activeSection = useScrollSpy(navItems.map(item => item.id))
  const { percentage } = useScrollPosition()

  // 监听滚动
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const offset = 80 // 导航栏高度
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
    setIsMenuOpen(false)
  }

  const handleContactClick = () => {
    // 复制微信号到剪贴板
    navigator.clipboard.writeText('Guangzhou_Kevin')
      .then(() => {
        alert('微信号已复制到剪贴板：Guangzhou_Kevin')
      })
      .catch(() => {
        prompt('请手动复制微信号：', 'Guangzhou_Kevin')
      })
  }

  return (
    <>
      {/* 导航栏 */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-heavy py-3 backdrop-blur-xl'
          : 'bg-transparent py-5'
      }`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-primary-gradient flex items-center justify-center">
                <span className="font-heading font-bold text-lg">AI</span>
              </div>
              <div>
                <h1 className="font-heading font-bold text-xl text-pure-white">
                  AI实操教练Kevin
                </h1>
                <p className="text-xs text-glow-purple">从AI小白到超级个体</p>
              </div>
            </div>

            {/* 桌面端导航菜单 */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* 行动按钮 */}
            <div className="hidden lg:flex items-center space-x-4">
              <button
                onClick={handleContactClick}
                className="btn-secondary flex items-center space-x-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>联系微信</span>
              </button>
            </div>

            {/* 移动端菜单按钮 */}
            <button
              className="lg:hidden btn-ghost"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* 移动端菜单 */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-30 lg:hidden">
          {/* 背景遮罩 */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* 菜单面板 */}
          <div className="absolute top-0 right-0 h-full w-64 bg-universe-blue/95 backdrop-blur-xl border-l border-white/10">
            <div className="p-6">
              {/* 关闭按钮 */}
              <div className="flex justify-end mb-8">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="btn-ghost p-2"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* 菜单项 */}
              <div className="space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left p-3 rounded-lg transition-colors ${
                      activeSection === item.id
                        ? 'bg-quantum-purple/20 text-quantum-purple'
                        : 'text-light-gray hover:bg-white/10 hover:text-pure-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* 联系按钮 */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <button
                  onClick={handleContactClick}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>联系微信: Guangzhou_Kevin</span>
                </button>

                <p className="paragraph-sm text-medium-gray text-center mt-4">
                  扫描二维码或搜索微信号添加
                </p>
              </div>

              {/* 社交媒体 */}
              <div className="mt-8 flex justify-center space-x-4">
                <a
                  href="https://my.feishu.cn/wiki/Y5btw6WKzi47kpkV4aWcW4Eonpf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost p-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="text-cyber-teal">知识库</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 滚动进度指示器 */}
      <div className="fixed top-0 left-0 right-0 z-30 h-1 bg-universe-blue">
        <div
          className="h-full bg-primary-gradient transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </>
  )
}
