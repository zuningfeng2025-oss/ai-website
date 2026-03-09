import * as THREE from 'three'

export interface ParticleSystemConfig {
  count: number
  size: number
  color: string
  speed: number
  mouseRadius: number
  isMobile: boolean
}

export class ParticleSystem {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  renderer: THREE.WebGLRenderer
  particles: THREE.Points
  mouse: THREE.Vector2
  raycaster: THREE.Raycaster
  config: ParticleSystemConfig
  private animationFrameId: number | null
  private handleMouseMove: (event: MouseEvent) => void
  private handleResize: () => void
  private handleTouchMove: (event: TouchEvent) => void

  constructor(container: HTMLElement, config: ParticleSystemConfig) {
    this.config = config
    this.mouse = new THREE.Vector2(0, 0)
    this.animationFrameId = null
    this.handleMouseMove = () => {}
    this.handleResize = () => {}
    this.handleTouchMove = () => {}

    // 初始化场景
    this.scene = new THREE.Scene()

    // 初始化相机
    this.camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    )
    this.camera.position.z = 5

    // 初始化渲染器
    this.renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !config.isMobile,
      powerPreference: 'high-performance'
    })
    this.renderer.setSize(container.clientWidth, container.clientHeight)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.setClearColor(0x000000, 0) // 透明背景

    container.appendChild(this.renderer.domElement)

    // 初始化粒子
    this.particles = this.createParticles()
    this.scene.add(this.particles)

    // 初始化光线投射
    this.raycaster = new THREE.Raycaster()

    // 添加光源
    this.addLights()

    // 绑定事件
    this.bindEvents()

    // 开始动画循环
    this.animate()
  }

  private createParticles(): THREE.Points {
    const geometry = new THREE.BufferGeometry()
    const vertices = []
    const colors = []

    // 颜色解析
    const color = new THREE.Color(this.config.color)

    for (let i = 0; i < this.config.count; i++) {
      // 随机位置
      const x = (Math.random() - 0.5) * 10
      const y = (Math.random() - 0.5) * 10
      const z = (Math.random() - 0.5) * 10
      vertices.push(x, y, z)

      // 随机颜色变化
      const r = Math.max(0, color.r + (Math.random() - 0.5) * 0.2)
      const g = Math.max(0, color.g + (Math.random() - 0.5) * 0.2)
      const b = Math.max(0, color.b + (Math.random() - 0.5) * 0.2)
      colors.push(r, g, b)
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))

    // 材质
    const material = new THREE.PointsMaterial({
      size: this.config.size,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    })

    return new THREE.Points(geometry, material)
  }

  private addLights() {
    // 环境光
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    this.scene.add(ambientLight)

    // 点光源
    const pointLight = new THREE.PointLight(0x6C63FF, 1, 100)
    pointLight.position.set(5, 5, 5)
    this.scene.add(pointLight)
  }

  private bindEvents() {
    // 鼠标移动
    this.handleMouseMove = (event) => {
      this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1
      this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', this.handleMouseMove)

    // 窗口大小调整
    this.handleResize = () => this.onResize()
    window.addEventListener('resize', this.handleResize)

    // 触摸事件（移动端）
    this.handleTouchMove = (event) => {
      if (event.touches.length > 0) {
        this.mouse.x = (event.touches[0].clientX / window.innerWidth) * 2 - 1
        this.mouse.y = -(event.touches[0].clientY / window.innerHeight) * 2 + 1
      }
    }
    window.addEventListener('touchmove', this.handleTouchMove)
  }

  private onResize() {
    const container = this.renderer.domElement.parentElement
    if (!container) return

    this.camera.aspect = container.clientWidth / container.clientHeight
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(container.clientWidth, container.clientHeight)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  }

  private animate() {
    this.animationFrameId = requestAnimationFrame(() => this.animate())

    // 更新粒子位置
    const positions = this.particles.geometry.attributes.position.array as Float32Array
    const time = Date.now() * 0.001

    for (let i = 0; i < positions.length; i += 3) {
      // 基础流动
      positions[i] += Math.sin(time + positions[i]) * 0.001 * this.config.speed
      positions[i + 1] += Math.cos(time + positions[i + 1]) * 0.001 * this.config.speed
      positions[i + 2] += Math.sin(time + positions[i + 2]) * 0.001 * this.config.speed

      // 鼠标交互
      if (this.mouse.length() > 0.1) {
        const dx = positions[i] - this.mouse.x * 10
        const dy = positions[i + 1] - this.mouse.y * 10
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < this.config.mouseRadius) {
          const force = (this.config.mouseRadius - distance) / this.config.mouseRadius
          positions[i] += dx * force * 0.01
          positions[i + 1] += dy * force * 0.01
        }
      }

      // 边界检查
      if (positions[i] > 5) positions[i] = -5
      if (positions[i] < -5) positions[i] = 5
      if (positions[i + 1] > 5) positions[i + 1] = -5
      if (positions[i + 1] < -5) positions[i + 1] = 5
      if (positions[i + 2] > 5) positions[i + 2] = -5
      if (positions[i + 2] < -5) positions[i + 2] = 5
    }

    this.particles.geometry.attributes.position.needsUpdate = true

    // 轻微旋转
    this.particles.rotation.x = time * 0.05
    this.particles.rotation.y = time * 0.03

    // 渲染
    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId)
      this.animationFrameId = null
    }

    window.removeEventListener('mousemove', this.handleMouseMove)
    window.removeEventListener('resize', this.handleResize)
    window.removeEventListener('touchmove', this.handleTouchMove)

    this.renderer.dispose()
    this.particles.geometry.dispose()
    ;(this.particles.material as THREE.Material).dispose()

    if (this.renderer.domElement.parentElement) {
      this.renderer.domElement.parentElement.removeChild(this.renderer.domElement)
    }
  }
}
