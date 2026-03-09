import { useState, useEffect } from 'react'

/**
 * 滚动监听hook，用于确定当前激活的页面区块
 * @param sectionIds 区块ID数组
 * @param options 配置选项
 */
export function useScrollSpy(
  sectionIds: string[],
  options: {
    rootMargin?: string
    threshold?: number | number[]
  } = {}
): string {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || '')
  const { rootMargin = '-20% 0px -80% 0px', threshold = 0 } = options

  useEffect(() => {
    // 创建IntersectionObserver实例
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        root: null,
        rootMargin,
        threshold,
      }
    )

    // 观察所有区块
    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })

    // 清理
    return () => {
      observer.disconnect()
    }
  }, [sectionIds, rootMargin, threshold])

  return activeSection
}

/**
 * 滚动到指定区块
 * @param id 区块ID
 * @param offset 偏移量（用于导航栏高度等）
 */
export function scrollToSection(id: string, offset: number = 80): void {
  const element = document.getElementById(id)
  if (!element) return

  const elementPosition = element.getBoundingClientRect().top
  const offsetPosition = elementPosition + window.pageYOffset - offset

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth',
  })
}

/**
 * 监听滚动位置
 * @returns 当前滚动位置和百分比
 */
export function useScrollPosition() {
  const [scrollPosition, setScrollPosition] = useState(() => {
    const y = window.scrollY
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
    const percentage = scrollHeight > 0 ? (y / scrollHeight) * 100 : 0
    return { y, percentage }
  })

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const percentage = scrollHeight > 0 ? (y / scrollHeight) * 100 : 0

      setScrollPosition({ y, percentage })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return scrollPosition
}

/**
 * 监听视窗大小变化
 */
export function useViewportSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return size
}
