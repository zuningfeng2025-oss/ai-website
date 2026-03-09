import { motion } from 'framer-motion'
import { Award, Users, TrendingUp, Code, FileText, BarChart } from 'lucide-react'
import { useEffectsControl } from '../../hooks/useReducedMotion'

export default function PersonalBrandSection() {
  const { shouldShowComplexAnimations } = useEffectsControl()
  const toneStyles = [
    { bg: 'bg-quantum-purple/20', text: 'text-quantum-purple' },
    { bg: 'bg-cyber-teal/20', text: 'text-cyber-teal' },
    { bg: 'bg-energy-pink/20', text: 'text-energy-pink' },
  ] as const

  const timelineItems = [
    {
      year: '2017',
      title: '互联网运营生涯开始',
      description: '加入知名互联网公司，开始积累运营经验',
      icon: <Users className="w-5 h-5" />,
    },
    {
      year: '2020',
      title: '团队管理经验',
      description: '晋升为运营总监，管理30+人团队',
      icon: <TrendingUp className="w-5 h-5" />,
    },
    {
      year: '2022',
      title: '首个AI项目落地',
      description: '主导AI客户跟进服务系统开发',
      icon: <Code className="w-5 h-5" />,
    },
    {
      year: '2023',
      title: 'AI内容生成系统',
      description: '打造企业级AI内容生产工作流',
      icon: <FileText className="w-5 h-5" />,
    },
    {
      year: '2024',
      title: 'AI行业研究系统',
      description: '开发深度行业分析与预测系统',
      icon: <BarChart className="w-5 h-5" />,
    },
    {
      year: '至今',
      title: 'AI实操教练',
      description: '专注AI培训与咨询服务，帮助职场人成长',
      icon: <Award className="w-5 h-5" />,
    },
  ]

  const projects = [
    {
      title: 'AI客户跟进服务系统',
      description: '为企业销售团队打造的智能客户管理工具，提升跟进效率40%',
      tech: ['自然语言处理', '自动化工作流', '数据分析'],
      result: '客户转化率提升25%',
    },
    {
      title: 'AI内容生成系统',
      description: '一站式的营销内容生产平台，支持多种内容格式自动生成',
      tech: ['GPT模型', '多模态生成', '内容优化'],
      result: '内容生产效率提升60%',
    },
    {
      title: 'AI行业深度研究系统',
      description: '行业数据分析与趋势预测平台，为决策提供数据支持',
      tech: ['数据挖掘', '预测模型', '可视化分析'],
      result: '研究报告产出时间缩短70%',
    },
  ]

  return (
    <section id="personal" className="section-container relative">
      {/* 背景 */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-midnight-purple/10 to-transparent" />

      <div className="relative z-10">
        {/* 标题 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 30 } : undefined}
          whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            9年经验
            <span className="text-gradient"> AI实战专家</span>
          </h2>
          <p className="section-subtitle">
            从互联网运营到AI项目落地，累计帮助团队用AI提升工作效率60%
          </p>
        </motion.div>

        {/* 个人简介卡片 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 40 } : undefined}
          whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
          className="card mb-16"
        >
          <div className="grid md:grid-cols-3 gap-8">
            {/* 头像区域 */}
            <div className="flex flex-col items-center">
              <div className="w-48 h-48 rounded-full bg-gradient-to-br from-quantum-purple to-cyber-teal p-1 mb-6">
                <div className="w-full h-full rounded-full bg-cosmic-black flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl mb-2">👨‍💻</div>
                    <p className="paragraph-sm text-glow-purple">AI实操教练</p>
                  </div>
                </div>
              </div>
              <h3 className="heading-3 mb-2">Kevin</h3>
              <p className="paragraph-sm text-glow-purple">AI实操教练</p>
            </div>

            {/* 简介内容 */}
            <div className="md:col-span-2">
              <h4 className="heading-3 mb-6">专业背景</h4>

              <div className="space-y-4 mb-8">
                <div className="p-4 rounded-lg bg-universe-blue/50">
                  <h5 className="paragraph font-semibold mb-2">🎯 核心专长</h5>
                  <p className="paragraph-sm text-light-gray">
                    专注于国产AI工具的系统化培训与实战应用，擅长将复杂技术转化为易学易懂的教学内容
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-universe-blue/50">
                  <h5 className="paragraph font-semibold mb-2">💡 教学理念</h5>
                  <p className="paragraph-sm text-light-gray">
                    强调"学以致用"，通过真实案例和项目实战，帮助学员快速将AI技能应用到工作和创业中
                  </p>
                </div>
              </div>

              {/* 关键数据 */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 rounded-lg bg-white/5">
                  <div className="text-2xl font-bold text-quantum-purple mb-1">9年</div>
                  <p className="paragraph-sm text-medium-gray">运营经验</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-white/5">
                  <div className="text-2xl font-bold text-cyber-teal mb-1">3个</div>
                  <p className="paragraph-sm text-medium-gray">AI项目</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-white/5">
                  <div className="text-2xl font-bold text-energy-pink mb-1">60%</div>
                  <p className="paragraph-sm text-medium-gray">效率提升</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-white/5">
                  <div className="text-2xl font-bold text-sun-yellow mb-1">1000+</div>
                  <p className="paragraph-sm text-medium-gray">学员受益</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 时间线 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 40 } : undefined}
          whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16"
        >
          <h3 className="heading-3 text-center mb-10">成长历程</h3>

          <div className="relative">
            {/* 时间线 */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-quantum-purple via-cyber-teal to-energy-pink" />

            {/* 时间线项目 */}
            <div className="space-y-12">
              {timelineItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={shouldShowComplexAnimations ? { opacity: 0, x: index % 2 === 0 ? -50 : 50 } : undefined}
                  whileInView={shouldShowComplexAnimations ? { opacity: 1, x: 0 } : undefined}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  {/* 内容 */}
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12'}`}>
                    <div className="card p-6">
                      <div className="flex items-center mb-3">
                        <div className={`p-2 rounded-lg mr-3 ${toneStyles[index % 3].bg}`}>
                          <div className={toneStyles[index % 3].text}>
                            {item.icon}
                          </div>
                        </div>
                        <h4 className="heading-4">{item.title}</h4>
                      </div>
                      <p className="paragraph-sm text-light-gray">{item.description}</p>
                    </div>
                  </div>

                  {/* 时间点 */}
                  <div className="absolute left-1/2 transform -translate-x-1/2">
                    <div className="w-4 h-4 rounded-full bg-quantum-purple border-4 border-cosmic-black" />
                    <div className="absolute inset-0 rounded-full bg-quantum-purple animate-ping opacity-20" />
                  </div>

                  {/* 年份 */}
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pl-12' : 'pr-12 text-right'}`}>
                    <div className={`inline-block px-4 py-2 rounded-lg ${toneStyles[index % 3].bg}`}>
                      <span className={`font-bold ${toneStyles[index % 3].text}`}>
                        {item.year}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* AI项目展示 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 40 } : undefined}
          whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h3 className="heading-3 text-center mb-10">主导的AI项目</h3>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="card group hover:scale-[1.02] transition-transform"
              >
                {/* 项目编号 */}
                <div className="text-6xl font-bold text-white/10 mb-2">0{index + 1}</div>

                <h4 className="heading-4 mb-3">{project.title}</h4>
                <p className="paragraph-sm text-light-gray mb-4">{project.description}</p>

                {/* 技术栈 */}
                <div className="mb-4">
                  <p className="paragraph-sm font-medium mb-2">核心技术：</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-white/5 text-xs text-medium-gray"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 成果 */}
                <div className="pt-4 border-t border-white/10">
                  <p className="paragraph-sm font-medium text-eco-green">
                    ✅ {project.result}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 教育理念 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 40 } : undefined}
          whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
          className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-quantum-purple/10 via-cyber-teal/10 to-energy-pink/10 border border-white/10"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="heading-3 mb-6">为什么选择跟我学习AI？</h3>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="p-4 rounded-lg bg-white/5">
                <div className="text-2xl mb-2">🎯</div>
                <h4 className="paragraph font-semibold mb-2">实战导向</h4>
                <p className="paragraph-sm text-light-gray">
                  所有教学内容都基于真实项目和案例
                </p>
              </div>
              <div className="p-4 rounded-lg bg-white/5">
                <div className="text-2xl mb-2">🚀</div>
                <h4 className="paragraph font-semibold mb-2">效率优先</h4>
                <p className="paragraph-sm text-light-gray">
                  专注能够立即产生价值的高效技能
                </p>
              </div>
              <div className="p-4 rounded-lg bg-white/5">
                <div className="text-2xl mb-2">🤝</div>
                <h4 className="paragraph font-semibold mb-2">长期支持</h4>
                <p className="paragraph-sm text-light-gray">
                  课程结束后持续提供指导和支持
                </p>
              </div>
              <div className="p-4 rounded-lg bg-white/5">
                <div className="text-2xl mb-2">💡</div>
                <h4 className="paragraph font-semibold mb-2">思维升级</h4>
                <p className="paragraph-sm text-light-gray">
                  不仅教工具使用，更培养AI思维
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-primary"
            >
              开始你的AI进阶之旅
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
