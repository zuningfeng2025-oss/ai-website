import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Mail, Globe, Clock, Copy, Check, ExternalLink } from 'lucide-react'
import { useEffectsControl } from '../../hooks/useReducedMotion'

export default function ContactSection() {
  const [copied, setCopied] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { shouldShowComplexAnimations } = useEffectsControl()
  type ContactColor = 'quantum-purple' | 'cyber-teal' | 'energy-pink'
  const methodStyleMap = {
    'quantum-purple': { bg: 'bg-quantum-purple/20', text: 'text-quantum-purple' },
    'cyber-teal': { bg: 'bg-cyber-teal/20', text: 'text-cyber-teal' },
    'energy-pink': { bg: 'bg-energy-pink/20', text: 'text-energy-pink' },
  } as const

  const wechatId = 'Guangzhou_Kevin'

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(wechatId)
      setCopied(true)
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // 模拟表单提交
    setTimeout(() => {
      alert(`感谢${formData.name}的咨询！我们会尽快通过${formData.email}与您联系。`)
      setFormData({ name: '', email: '', service: '', message: '' })
      setIsSubmitting(false)
    }, 1500)
  }

  const contactMethods = [
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: '微信联系',
      value: wechatId,
      action: handleCopy,
      actionText: copied ? '已复制' : '复制微信号',
      color: 'quantum-purple' as ContactColor,
      description: '最快捷的咨询方式，工作日9:00-21:00在线',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: '邮箱联系',
      value: 'kevin@example.com',
      action: () => window.location.href = 'mailto:kevin@example.com',
      actionText: '发送邮件',
      color: 'cyber-teal' as ContactColor,
      description: '适合详细的项目咨询和合作洽谈',
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'AI知识库',
      value: '飞书文档',
      action: () => window.open('https://my.feishu.cn/wiki/Y5btw6WKzi47kpkV4aWcW4Eonpf', '_blank'),
      actionText: '访问知识库',
      color: 'energy-pink' as ContactColor,
      description: '免费AI学习资源和技术文档',
    },
  ]

  const serviceOptions = [
    { value: '', label: '请选择服务类型' },
    { value: 'training', label: '4周线下AI实战课' },
    { value: 'installation-remote', label: 'OpenClaw远程安装 (¥499)' },
    { value: 'installation-on-site', label: 'OpenClaw上门安装 (¥999)' },
    { value: 'consultation', label: '一对一AI咨询' },
    { value: 'other', label: '其他服务需求' },
  ]

  return (
    <section id="contact" className="section-container relative">
      {/* 背景 */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-midnight-purple/20 to-cosmic-black" />

      <div className="relative z-10">
        {/* 标题 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 30 } : undefined}
          whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            立即开启你的
            <span className="text-gradient"> AI进阶之旅</span>
          </h2>
          <p className="section-subtitle">
            选择最适合你的联系方式，让我们一起探索AI的无限可能
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* 联系方式 */}
          <motion.div
            initial={shouldShowComplexAnimations ? { opacity: 0, x: -40 } : undefined}
            whileInView={shouldShowComplexAnimations ? { opacity: 1, x: 0 } : undefined}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="card mb-8">
              <h3 className="heading-3 mb-8">直接联系</h3>

              <div className="space-y-6">
                {contactMethods.map((method, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center">
                        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mr-4 ${methodStyleMap[method.color].bg}`}>
                          <div className={methodStyleMap[method.color].text}>
                            {method.icon}
                          </div>
                        </div>
                        <div>
                          <h4 className="paragraph font-semibold">{method.title}</h4>
                          <p className="paragraph-sm text-light-gray">{method.description}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <p className="font-mono text-lg font-bold text-pure-white">{method.value}</p>
                      <button
                        onClick={method.action}
                        className={`btn ${copied && method.title === '微信联系' ? 'bg-eco-green/20 text-eco-green' : 'btn-secondary'}`}
                      >
                        {method.title === '微信联系' && copied ? (
                          <>
                            <Check className="w-4 h-4 mr-2" />
                            {method.actionText}
                          </>
                        ) : (
                          <>
                            {method.title === '微信联系' ? (
                              <Copy className="w-4 h-4 mr-2" />
                            ) : (
                              <ExternalLink className="w-4 h-4 mr-2" />
                            )}
                            {method.actionText}
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 服务信息 */}
            <div className="p-6 rounded-xl bg-gradient-to-r from-quantum-purple/10 to-cyber-teal/10 border border-white/10">
              <div className="flex items-center mb-4">
                <Clock className="w-6 h-6 text-sun-yellow mr-3" />
                <h4 className="paragraph font-semibold">服务时间与说明</h4>
              </div>

              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-eco-green mt-2 mr-3" />
                  <p className="paragraph-sm">工作日：9:00 - 21:00</p>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-eco-green mt-2 mr-3" />
                  <p className="paragraph-sm">周末：10:00 - 18:00</p>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-eco-green mt-2 mr-3" />
                  <p className="paragraph-sm">紧急咨询：24小时内回复</p>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-eco-green mt-2 mr-3" />
                  <p className="paragraph-sm">线下课程：广州每周日开课</p>
                </li>
              </ul>

              <div className="p-4 rounded-lg bg-black/20">
                <p className="paragraph-sm text-sun-yellow">
                  💡 温馨提示：添加微信时请备注"AI咨询"，以便快速通过验证
                </p>
              </div>
            </div>
          </motion.div>

          {/* 咨询表单 */}
          <motion.div
            initial={shouldShowComplexAnimations ? { opacity: 0, x: 40 } : undefined}
            whileInView={shouldShowComplexAnimations ? { opacity: 1, x: 0 } : undefined}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="card">
              <h3 className="heading-3 mb-2">快速咨询表单</h3>
              <p className="paragraph-sm text-light-gray mb-8">
                填写基本信息，我们会尽快与您联系
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block paragraph-sm font-medium mb-2">
                    姓名 *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-quantum-purple focus:outline-none transition-colors"
                    placeholder="请输入您的姓名"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block paragraph-sm font-medium mb-2">
                    邮箱 *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-quantum-purple focus:outline-none transition-colors"
                    placeholder="请输入您的邮箱地址"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block paragraph-sm font-medium mb-2">
                    感兴趣的服务 *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-quantum-purple focus:outline-none transition-colors"
                  >
                    {serviceOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block paragraph-sm font-medium mb-2">
                    具体需求或问题
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-quantum-purple focus:outline-none transition-colors resize-none"
                    placeholder="请简要描述您的需求或问题..."
                  />
                </div>

                <div className="p-4 rounded-lg bg-cyber-teal/10 border border-cyber-teal/20">
                  <p className="paragraph-sm text-cyber-teal">
                    📞 提交表单后，我们会在24小时内通过您提供的联系方式与您联系。
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary"
                >
                  {isSubmitting ? '提交中...' : '提交咨询申请'}
                </button>

                <p className="paragraph-sm text-medium-gray text-center">
                  提交即表示您同意我们的
                  <a href="#contact" className="text-cyber-teal hover:underline mx-1">隐私政策</a>
                  和
                  <a href="#contact" className="text-cyber-teal hover:underline mx-1">服务条款</a>
                </p>
              </form>
            </div>

            {/* 常见问题 */}
            <div className="mt-8">
              <h4 className="paragraph font-semibold mb-4">常见问题</h4>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-white/5">
                  <h5 className="paragraph-sm font-medium mb-2">Q: 课程适合完全没有AI基础的小白吗？</h5>
                  <p className="paragraph-sm text-light-gray">
                    A: 完全适合！课程从零开始教学，专门为AI小白设计，确保每位学员都能跟上进度。
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-white/5">
                  <h5 className="paragraph-sm font-medium mb-2">Q: OpenClaw安装需要准备什么？</h5>
                  <p className="paragraph-sm text-light-gray">
                    A: 只需要一台Mac mini或Windows电脑，我们会指导您完成所有准备工作。
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-white/5">
                  <h5 className="paragraph-sm font-medium mb-2">Q: 报名后可以退款吗？</h5>
                  <p className="paragraph-sm text-light-gray">
                    A: 开课前7天可全额退款，开课后3天内可申请50%退款，详见服务条款。
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 行动召唤 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 40 } : undefined}
          whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
          className="mt-20 text-center"
        >
          <div className="max-w-2xl mx-auto">
            <h3 className="heading-3 mb-6">还在犹豫？</h3>
            <p className="paragraph-lg mb-8">
              每一分钟等待，都是在错失AI带来的效率革命机会。
              <br />
              现在就开始行动，成为掌握未来的"超级个体"！
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleCopy}
                className="btn-primary"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                立即添加微信咨询
              </button>
              <button
                onClick={() => {
                  window.open('https://my.feishu.cn/wiki/Y5btw6WKzi47kpkV4aWcW4Eonpf', '_blank')
                }}
                className="btn-secondary"
              >
                <ExternalLink className="w-5 h-5 mr-2" />
                免费访问AI知识库
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
