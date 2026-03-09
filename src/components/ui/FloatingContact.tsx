import { useState, useEffect } from 'react'
import { MessageCircle, X, Copy, Check } from 'lucide-react'

export default function FloatingContact() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [copied, setCopied] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up')
  const [lastScrollY, setLastScrollY] = useState(0)

  const wechatId = 'Guangzhou_Kevin'

  // 监听滚动方向
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY > lastScrollY) {
        setScrollDirection('down')
      } else {
        setScrollDirection('up')
      }

      setLastScrollY(currentScrollY)

      // 接近底部时隐藏
      const scrollHeight = document.documentElement.scrollHeight
      const viewportHeight = window.innerHeight
      const scrollPercentage = (currentScrollY / (scrollHeight - viewportHeight)) * 100

      setIsVisible(scrollPercentage < 95)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(wechatId)
      setCopied(true)

      // 3秒后重置状态
      setTimeout(() => setCopied(false), 3000)
    } catch {
      // 降级方案
      const textArea = document.createElement('textarea')
      textArea.value = wechatId
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)

      setCopied(true)
      setTimeout(() => setCopied(false), 3000)
    }
  }

  return (
    <div
      className={`fixed right-6 z-40 transition-all duration-500 ease-out ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-20 opacity-0'
      } ${scrollDirection === 'down' ? 'bottom-24' : 'bottom-6'}`}
    >
      {/* 浮动按钮 */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`btn-primary shadow-glow-lg relative overflow-hidden group ${
          isExpanded ? 'rounded-xl px-6' : 'rounded-full p-4'
        }`}
      >
        {/* 背景光环 */}
        <div className="absolute inset-0 rounded-full bg-quantum-purple/20 animate-pulse-glow" />

        {/* 内容 */}
        <div className="relative flex items-center space-x-3">
          {isExpanded ? (
            <>
              <MessageCircle className="w-5 h-5" />
              <span className="font-medium">联系微信</span>
              <X className="w-4 h-4 ml-2" />
            </>
          ) : (
            <MessageCircle className="w-6 h-6" />
          )}
        </div>

        {/* 悬停效果 */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      </button>

      {/* 扩展面板 */}
      {isExpanded && (
        <div className="absolute right-0 bottom-full mb-4 w-80 animate-in slide-in-from-bottom-10">
          <div className="glass-heavy rounded-xl p-6 shadow-2xl border border-white/20">
            {/* 标题 */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-bold text-lg text-pure-white">
                添加微信联系
              </h3>
              <button
                onClick={() => setIsExpanded(false)}
                className="btn-ghost p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 微信号展示 */}
            <div className="mb-6">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div>
                  <p className="paragraph-sm text-medium-gray">微信号</p>
                  <p className="font-mono text-lg font-bold text-quantum-purple">
                    {wechatId}
                  </p>
                </div>
                <button
                  onClick={handleCopy}
                  className={`btn ${copied ? 'bg-eco-green/20 text-eco-green' : 'btn-secondary'}`}
                  disabled={copied}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      已复制
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      复制
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 二维码区域（占位） */}
            <div className="mb-6 p-4 bg-white/5 rounded-lg text-center">
              <div className="w-40 h-40 mx-auto bg-gradient-to-br from-quantum-purple/20 to-cyber-teal/20 rounded-lg flex items-center justify-center mb-3">
                <div className="text-center">
                  <div className="text-4xl mb-2">📱</div>
                  <p className="paragraph-sm text-medium-gray">微信二维码</p>
                </div>
              </div>
              <p className="paragraph-sm text-medium-gray">
                扫描二维码添加微信好友
              </p>
            </div>

            {/* 服务时间 */}
            <div className="p-3 bg-sun-yellow/10 border border-sun-yellow/20 rounded-lg">
              <p className="paragraph-sm text-sun-yellow text-center">
                💡 服务时间：工作日 9:00-21:00，周末 10:00-18:00
              </p>
            </div>

            {/* 其他联系方式 */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="paragraph-sm text-medium-gray mb-3">其他联系方式</p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://my.feishu.cn/wiki/Y5btw6WKzi47kpkV4aWcW4Eonpf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-center"
                >
                  <p className="paragraph-sm text-cyber-teal">📚 AI知识库</p>
                </a>
                <button
                  onClick={() => {
                    window.location.href = 'mailto:kevin@example.com'
                  }}
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-center"
                >
                  <p className="paragraph-sm text-energy-pink">📧 发送邮件</p>
                </button>
              </div>
            </div>
          </div>

          {/* 小箭头 */}
          <div className="absolute -bottom-2 right-6 w-4 h-4 glass-heavy rotate-45 border-r border-b border-white/20" />
        </div>
      )}

      {/* 复制成功提示 */}
      {copied && (
        <div className="absolute bottom-full right-0 mb-2 animate-in slide-in-from-bottom-10">
          <div className="bg-eco-green/20 backdrop-blur-sm border border-eco-green/30 rounded-lg px-4 py-2">
            <p className="paragraph-sm text-eco-green font-medium flex items-center">
              <Check className="w-4 h-4 mr-2" />
              微信号已复制到剪贴板！
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
