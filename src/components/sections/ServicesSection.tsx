import { motion } from 'framer-motion'
import { Users, Target, CheckCircle, Cpu, Shield, Clock } from 'lucide-react'
import { useEffectsControl } from '../../hooks/useReducedMotion'

export default function ServicesSection() {
  const { shouldShowComplexAnimations } = useEffectsControl()
  type ServiceColor = 'quantum-purple' | 'cyber-teal'
  const colorStyles = {
    'quantum-purple': {
      iconBg: 'bg-quantum-purple/20',
      iconText: 'text-quantum-purple',
      highlightBox: 'bg-quantum-purple/10 border-quantum-purple/20',
      checkIcon: 'text-quantum-purple',
    },
    'cyber-teal': {
      iconBg: 'bg-cyber-teal/20',
      iconText: 'text-cyber-teal',
      highlightBox: 'bg-cyber-teal/10 border-cyber-teal/20',
      checkIcon: 'text-cyber-teal',
    },
  } as const

  const services = [
    {
      id: 'training',
      title: '4周线下AI实战课',
      subtitle: '广州每周日 | 小班教学',
      price: '¥1000',
      icon: <Target className="w-8 h-8" />,
      color: 'quantum-purple' as ServiceColor,
      features: [
        'CO-STAR心法精准提问',
        '职场提效：秒读文档、自动化Excel/PPT',
        '流量创作：爆款文案、AI绘画与视频',
        '副业变现：个人IP定位与实战路径',
        '4节课×90分钟，2次完成',
        '课后答疑+作业批改',
      ],
      highlight: '最适合AI小白的系统入门课',
    },
    {
      id: 'installation',
      title: 'OpenClaw安装服务',
      subtitle: '专业安装配置 + 1周售后',
      price: '远程¥499 / 上门¥999',
      icon: <Cpu className="w-8 h-8" />,
      color: 'cyber-teal' as ServiceColor,
      features: [
        '支持Mac mini/Windows电脑',
        '完整环境配置与优化',
        '基础使用教学指导',
        '7×24小时售后支持',
        '性能调优建议',
        '常见问题解决方案',
      ],
      highlight: '告别复杂配置，一键搞定AI工作流',
    },
  ]

  const courseModules = [
    {
      week: '第1周',
      title: 'AI基础与CO-STAR心法',
      items: ['国产AI工具对比', '精准提问技巧', '基础工作流搭建'],
    },
    {
      week: '第2周',
      title: '职场效率革命',
      items: ['文档智能处理', 'Excel/PPT自动化', '高情商写作助手'],
    },
    {
      week: '第3周',
      title: '内容创作加速',
      items: ['爆款文案生成', 'AI绘画入门', '视频脚本创作'],
    },
    {
      week: '第4周',
      title: '副业变现实战',
      items: ['个人IP定位', '变现路径设计', '实战项目指导'],
    },
  ]

  return (
    <section id="services" className="section-container relative">
      {/* 背景 */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-universe-blue/30 to-transparent" />

      <div className="relative z-10">
        {/* 标题 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 30 } : undefined}
          whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            专业AI服务
            <span className="text-gradient"> 助力成长</span>
          </h2>
          <p className="section-subtitle">
            无论你是想系统学习AI，还是需要专业工具安装，我们都有适合你的解决方案
          </p>
        </motion.div>

        {/* 服务卡片 */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={shouldShowComplexAnimations ? { opacity: 0, y: 40 } : undefined}
              whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="card hover:scale-[1.02] transition-transform"
            >
              {/* 卡片头部 */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${colorStyles[service.color].iconBg} mb-4`}>
                    <div className={colorStyles[service.color].iconText}>
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="heading-3 mb-2">{service.title}</h3>
                  <p className="paragraph text-light-gray mb-4">{service.subtitle}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-pure-white">{service.price}</div>
                  {service.id === 'installation' && (
                    <p className="paragraph-sm text-medium-gray mt-1">两种方式可选</p>
                  )}
                </div>
              </div>

              {/* 特色标签 */}
              <div className={`mb-6 p-3 rounded-lg border ${colorStyles[service.color].highlightBox}`}>
                <p className="paragraph-sm text-center font-medium">
                  ✨ {service.highlight}
                </p>
              </div>

              {/* 功能列表 */}
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${colorStyles[service.color].checkIcon}`} />
                    <span className="paragraph">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* 行动按钮 */}
              <button
                onClick={() => {
                  // 滚动到联系区域
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className={`w-full btn ${service.id === 'training' ? 'btn-primary' : 'btn-secondary'}`}
              >
                立即咨询{service.title}
              </button>
            </motion.div>
          ))}
        </div>

        {/* 课程大纲 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 40 } : undefined}
          whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16"
        >
          <div className="text-center mb-10">
            <h3 className="heading-3 mb-4">4周线下课程大纲</h3>
            <p className="paragraph text-light-gray max-w-2xl mx-auto">
              循序渐进的学习路径，从基础到实战，确保每节课都有收获
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courseModules.map((module, index) => (
              <div
                key={index}
                className="card relative overflow-hidden group"
              >
                {/* 周数标签 */}
                <div className="absolute top-0 right-0 bg-quantum-purple text-pure-white px-3 py-1 rounded-bl-lg rounded-tr-lg">
                  <span className="font-bold">{module.week}</span>
                </div>

                {/* 装饰元素 */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-quantum-purple/10 rounded-full blur-xl group-hover:scale-125 transition-transform duration-500" />

                <div className="relative z-10">
                  <h4 className="heading-4 mb-4">{module.title}</h4>
                  <ul className="space-y-2">
                    {module.items.map((item, i) => (
                      <li key={i} className="flex items-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyber-teal mr-3" />
                        <span className="paragraph-sm">{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* 课时信息 */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center text-sun-yellow">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="paragraph-sm">90分钟/节</span>
                    </div>
                    <div className="flex items-center text-cyber-teal">
                      <Users className="w-4 h-4 mr-2" />
                      <span className="paragraph-sm">小班教学</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 安装服务对比 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 40 } : undefined}
          whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
          className="card-glass"
        >
          <div className="text-center mb-8">
            <h3 className="heading-3 mb-4">OpenClaw安装方式对比</h3>
            <p className="paragraph text-light-gray">
              选择最适合你的安装方式，享受专业的AI工具配置服务
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 rounded-xl bg-gradient-to-br from-cyber-teal/10 to-transparent border border-cyber-teal/20">
              <div className="flex items-center justify-between mb-6">
                <h4 className="heading-4 text-cyber-teal">远程安装</h4>
                <div className="text-2xl font-bold text-pure-white">¥499</div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-cyber-teal mr-3" />
                  <span>无需出门，线上完成</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-cyber-teal mr-3" />
                  <span>1对1远程指导</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-cyber-teal mr-3" />
                  <span>包含1周售后支持</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-cyber-teal mr-3" />
                  <span>基础使用教学</span>
                </li>
              </ul>
              <p className="paragraph-sm text-medium-gray">
                适合有一定技术基础，希望快速上手的用户
              </p>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-br from-energy-pink/10 to-transparent border border-energy-pink/20">
              <div className="flex items-center justify-between mb-6">
                <h4 className="heading-4 text-energy-pink">上门安装</h4>
                <div className="text-2xl font-bold text-pure-white">¥999</div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-energy-pink mr-3" />
                  <span>专业技术员上门服务</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-energy-pink mr-3" />
                  <span>硬件检查与优化</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-energy-pink mr-3" />
                  <span>深度定制配置</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-energy-pink mr-3" />
                  <span>现场实操教学</span>
                </li>
              </ul>
              <p className="paragraph-sm text-medium-gray">
                适合希望获得全方位服务和技术支持的用户
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center">
                <Shield className="w-5 h-5 text-sun-yellow mr-3" />
                <p className="paragraph-sm text-light-gray">
                  两种方式均包含7天售后支持和问题解答
                </p>
              </div>
              <button
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-primary"
              >
                立即预约安装服务
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
