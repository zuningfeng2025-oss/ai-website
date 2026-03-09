import { motion } from 'framer-motion'
import { Star, Quote, TrendingUp, Clock, Users } from 'lucide-react'
import { useEffectsControl } from '../../hooks/useReducedMotion'

export default function SuccessCasesSection() {
  const { shouldShowComplexAnimations } = useEffectsControl()
  type MetricColor = 'sun-yellow' | 'eco-green' | 'cyber-teal' | 'quantum-purple'
  const metricStyleMap = {
    'sun-yellow': { bg: 'bg-sun-yellow/20', text: 'text-sun-yellow' },
    'eco-green': { bg: 'bg-eco-green/20', text: 'text-eco-green' },
    'cyber-teal': { bg: 'bg-cyber-teal/20', text: 'text-cyber-teal' },
    'quantum-purple': { bg: 'bg-quantum-purple/20', text: 'text-quantum-purple' },
  } as const

  const successCases = [
    {
      name: '张女士',
      role: '营销经理',
      company: '某科技公司',
      avatar: '👩‍💼',
      result: 'PPT制作时间从3小时缩短到30分钟',
      testimonial: '课程实战性非常强，学完就能立即应用到工作中。CO-STAR心法让我的提问效率大幅提升！',
      rating: 5,
      improvements: ['文档处理效率', '内容创作速度', '数据分析能力'],
      stats: { time: '-83%', output: '+40%' },
    },
    {
      name: '李先生',
      role: '前端工程师',
      company: '某互联网公司',
      avatar: '👨‍💻',
      result: 'OpenClaw安装后，代码调试效率提升40%',
      testimonial: '安装服务非常专业，售后响应迅速。AI工具现在是我日常开发的重要助手！',
      rating: 5,
      improvements: ['代码调试', '问题解决', '开发效率'],
      stats: { efficiency: '+40%', bugs: '-30%' },
    },
    {
      name: '王先生',
      role: '创业者',
      company: '个人工作室',
      avatar: '👨‍💼',
      result: '结合AI培训，自媒体账号3个月涨粉2万',
      testimonial: '从0到1的系统指导，价值远超学费。AI让我一个人也能做出专业的内容！',
      rating: 5,
      improvements: ['内容创作', '账号运营', '变现能力'],
      stats: { followers: '+20000', revenue: '+150%' },
    },
  ]

  const metrics = [
    { value: '95%', label: '学员满意度', icon: <Star className="w-6 h-6" />, color: 'sun-yellow' as MetricColor },
    { value: '60%', label: '平均效率提升', icon: <TrendingUp className="w-6 h-6" />, color: 'eco-green' as MetricColor },
    { value: '3小时→30分钟', label: '典型任务时间减少', icon: <Clock className="w-6 h-6" />, color: 'cyber-teal' as MetricColor },
    { value: '1000+', label: '累计服务学员', icon: <Users className="w-6 h-6" />, color: 'quantum-purple' as MetricColor },
  ]

  return (
    <section id="cases" className="section-container relative">
      {/* 背景 */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-universe-blue/20 to-transparent" />

      <div className="relative z-10">
        {/* 标题 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 30 } : undefined}
          whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            学员成功案例
            <span className="text-gradient"> 见证成长</span>
          </h2>
          <p className="section-subtitle">
            看看其他学员如何通过系统学习AI，实现工作效率飞跃和副业收入增长
          </p>
        </motion.div>

        {/* 数据指标 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 40 } : undefined}
          whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="card text-center group hover:scale-105 transition-transform"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 mx-auto ${metricStyleMap[metric.color].bg}`}>
                <div className={metricStyleMap[metric.color].text}>
                  {metric.icon}
                </div>
              </div>
              <div className="text-3xl font-bold text-pure-white mb-2">{metric.value}</div>
              <p className="paragraph-sm text-medium-gray">{metric.label}</p>
            </div>
          ))}
        </motion.div>

        {/* 成功案例 */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {successCases.map((caseItem, index) => (
            <motion.div
              key={index}
              initial={shouldShowComplexAnimations ? { opacity: 0, y: 40 } : undefined}
              whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="card group hover:scale-[1.02] transition-transform"
            >
              {/* 学员信息 */}
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-quantum-purple to-cyber-teal flex items-center justify-center text-3xl mr-4">
                  {caseItem.avatar}
                </div>
                <div>
                  <h3 className="heading-4 mb-1">{caseItem.name}</h3>
                  <p className="paragraph-sm text-light-gray">
                    {caseItem.role} | {caseItem.company}
                  </p>
                  {/* 评分 */}
                  <div className="flex items-center mt-2">
                    {[...Array(caseItem.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-sun-yellow fill-current" />
                    ))}
                  </div>
                </div>
              </div>

              {/* 核心成果 */}
              <div className="mb-6 p-4 rounded-lg bg-gradient-to-r from-quantum-purple/10 to-cyber-teal/10">
                <div className="flex items-center mb-2">
                  <TrendingUp className="w-5 h-5 text-eco-green mr-2" />
                  <h4 className="paragraph font-semibold">核心成果</h4>
                </div>
                <p className="paragraph">{caseItem.result}</p>
              </div>

              {/* 学员评价 */}
              <div className="mb-6 relative">
                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-quantum-purple/20" />
                <p className="paragraph italic text-light-gray pl-6">
                  "{caseItem.testimonial}"
                </p>
              </div>

              {/* 能力提升 */}
              <div className="mb-6">
                <h4 className="paragraph font-semibold mb-3">能力提升</h4>
                <div className="flex flex-wrap gap-2">
                  {caseItem.improvements.map((improvement, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-white/5 text-sm text-light-gray"
                    >
                      {improvement}
                    </span>
                  ))}
                </div>
              </div>

              {/* 数据统计 */}
              <div className="pt-4 border-t border-white/10">
                <div className="flex justify-between">
                  {Object.entries(caseItem.stats).map(([key, value], i) => (
                    <div key={i} className="text-center">
                      <div className={`text-xl font-bold ${
                        i === 0 ? 'text-eco-green' : 'text-cyber-teal'
                      }`}>
                        {value}
                      </div>
                      <p className="paragraph-sm text-medium-gray capitalize">{key}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 培训效果展示 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 40 } : undefined}
          whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
          className="card-glass mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="heading-3 mb-4">培训前后对比</h3>
            <p className="paragraph text-light-gray">
              系统学习AI带来的不仅仅是工具使用，更是工作效率和生活质量的全面提升
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 rounded-xl bg-gradient-to-br from-universe-blue to-transparent border border-white/10">
              <h4 className="heading-4 mb-6 text-energy-pink">培训前常见困扰</h4>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-energy-pink mt-2 mr-3" />
                  <p className="paragraph">AI工具复杂难上手，学习成本高</p>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-energy-pink mt-2 mr-3" />
                  <p className="paragraph">重复性工作耗时，缺乏自动化方案</p>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-energy-pink mt-2 mr-3" />
                  <p className="paragraph">想发展副业但缺乏技能支持</p>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-energy-pink mt-2 mr-3" />
                  <p className="paragraph">AI提问效果不理想，得不到想要的结果</p>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-br from-eco-green/10 to-transparent border border-eco-green/20">
              <h4 className="heading-4 mb-6 text-eco-green">培训后显著改善</h4>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-eco-green mt-2 mr-3" />
                  <p className="paragraph">系统掌握AI工具，工作效率提升60%+</p>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-eco-green mt-2 mr-3" />
                  <p className="paragraph">自动化处理重复工作，释放更多创意时间</p>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-eco-green mt-2 mr-3" />
                  <p className="paragraph">掌握副业变现技能，开启多元收入</p>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-eco-green mt-2 mr-3" />
                  <p className="paragraph">精准提问获得理想结果，成为AI沟通专家</p>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* 学员成果展示 */}
        <motion.div
          initial={shouldShowComplexAnimations ? { opacity: 0, y: 40 } : undefined}
          whileInView={shouldShowComplexAnimations ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center"
        >
          <h3 className="heading-3 mb-8">更多学员正在实现突破...</h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              { icon: '💼', value: '85%', label: '实现职场晋升或加薪' },
              { icon: '🚀', value: '92%', label: '工作效率显著提升' },
              { icon: '💰', value: '68%', label: '开启副业收入' },
              { icon: '⭐', value: '97%', label: '愿意推荐给朋友' },
            ].map((item, index) => (
              <div key={index} className="p-6 rounded-xl bg-white/5">
                <div className="text-3xl mb-3">{item.icon}</div>
                <div className="text-2xl font-bold text-pure-white mb-2">{item.value}</div>
                <p className="paragraph-sm text-light-gray">{item.label}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn-primary"
          >
            加入成功学员行列
          </button>
        </motion.div>
      </div>
    </section>
  )
}
