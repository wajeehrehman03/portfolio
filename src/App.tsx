import { useEffect, useState } from 'react'
import type { PointerEvent } from 'react'
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import type { Variants } from 'framer-motion'
import Lenis from 'lenis'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Menu,
  Sparkles,
  Sun,
  Moon,
  Workflow,
  X,
} from 'lucide-react'
import './Portfolio.css'

type Project = {
  name: string
  repo: string
  description: string
  tags: string[]
  category: string
  demo?: string
  number: string
}

const featuredProjects: Project[] = [
  {
    name: 'SyncGuard',
    repo: 'sync_guard',
    description:
      'An offline-first sync engine built for concurrent edits. Version vectors detect real conflicts; pluggable merge strategies, cursor-based sync, and a complete audit trail keep replicas convergent.',
    tags: ['Python', 'FastAPI', 'React', 'PostgreSQL'],
    category: 'Python',
    demo: 'https://syncguard-one.vercel.app',
    number: '01',
  },
  {
    name: 'Backbone',
    repo: 'backbone',
    description:
      'A reliability gate for company AI assistants. It pressure-tests bots against policy, scores risk with uncertainty, and can block risky releases in CI.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'AI evaluation'],
    category: 'TypeScript',
    demo: 'https://backbone-beige.vercel.app',
    number: '02',
  },
  {
    name: 'Academix',
    repo: 'Academix',
    description:
      'An academic operations workspace with role-based access, student and course enrollment, SuperAdmin notifications, and governance audit logs.',
    tags: ['Angular', 'TypeScript', '.NET Web API', 'C#'],
    category: 'TypeScript',
    number: '03',
  },
  {
    name: 'Traffic Optimization System',
    repo: 'Traffic-Optimization-system',
    description:
      'A traffic operations dashboard prototype for intersection monitoring, signal controls, camera feeds, congestion analytics, and incident alerts.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Traffic analytics'],
    category: 'Web',
    number: '04',
  },
]

const moreProjects: Project[] = [
  {
    name: 'ExamSlot',
    repo: 'examslot',
    description:
      'A self-service exam date-sheet system for a multi-branch university, with slot selection, conflict checks, printable schedules, and change requests.',
    tags: ['Next.js', 'TypeScript', 'Supabase'],
    category: 'TypeScript',
    demo: 'https://examslot.vercel.app',
    number: '05',
  },
  {
    name: 'POS System',
    repo: 'PosSystem',
    description:
      'An ASP.NET Core point-of-sale API with role-based access control and JWT authentication, alongside a JavaScript-based frontend.',
    tags: ['C#', 'ASP.NET Core', 'JWT', 'JavaScript'],
    category: 'C#',
    number: '06',
  },
  {
    name: 'StudentManagement',
    repo: 'StudentManagement',
    description:
      'A small student-management repository. Its public README currently contains only the project title, so implementation details are not documented.',
    tags: ['Undocumented'],
    category: 'Other',
    number: '07',
  },
]

const filters = ['All', 'TypeScript', 'C#', 'Other']
const profileUrl = 'https://github.com/wajeehrehman03'
const linkedinUrl = 'https://www.linkedin.com/in/wajeeh-ur-rehman-3276a7232/'
const email = 'mwajeeh.urrehman@gmail.com'
const reveal: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
  },
}
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const reducedReveal: Variants = {
  hidden: { opacity: 1, y: 0, scale: 1 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0 } },
}
const reducedStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0 } },
}
const headlineStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045 } },
}
const headlineWord: Variants = {
  hidden: { opacity: 0, y: '110%' },
  visible: {
    opacity: 1,
    y: '0%',
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
}
const reducedHeadlineWord: Variants = {
  hidden: { opacity: 1, y: '0%' },
  visible: { opacity: 1, y: '0%', transition: { duration: 0 } },
}
const headlineLines = [
  'Solving real-world',
  'bottlenecks with',
  'clean code and',
  'smart architecture',
]

function App() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [avatarHovered, setAvatarHovered] = useState(false)
  const [loaderVisible, setLoaderVisible] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [scrolled, setScrolled] = useState(false)
  const prefersReducedMotion =
    useReducedMotion() ?? window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const revealVariants = prefersReducedMotion ? reducedReveal : reveal
  const staggerVariants = prefersReducedMotion ? reducedStagger : stagger
  const headlineWordVariants = prefersReducedMotion ? reducedHeadlineWord : headlineWord
  const { scrollY, scrollYProgress } = useScroll()
  const heroParallaxY = useTransform(scrollY, [0, 1000], [0, -58])
  const orbitParallaxY = useTransform(scrollY, [0, 900], [0, -26])
  const springProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })
  const progress = prefersReducedMotion ? scrollYProgress : springProgress
  const heroCtaX = useSpring(0, { stiffness: 240, damping: 18, mass: 0.25 })
  const heroCtaY = useSpring(0, { stiffness: 240, damping: 18, mass: 0.25 })
  const contactCtaX = useSpring(0, { stiffness: 240, damping: 18, mass: 0.25 })
  const contactCtaY = useSpring(0, { stiffness: 240, damping: 18, mass: 0.25 })

  const visibleProjects =
    activeFilter === 'All'
      ? moreProjects
      : moreProjects.filter((project) => project.category === activeFilter)
  const avatarHidden = prefersReducedMotion
    ? { opacity: 1, scale: 1, rotateY: 0, rotateZ: 0 }
    : { opacity: 0, scale: 0.6, rotateY: -360, rotateZ: -12 }
  const avatarVisible = { opacity: 1, scale: 1, rotateY: 0, rotateZ: 0 }

  useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 16))

  useEffect(() => {
    if (!loaderVisible) return
    const timer = window.setTimeout(() => setLoaderVisible(false), 880)
    return () => window.clearTimeout(timer)
  }, [loaderVisible])

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.style.colorScheme = theme
    localStorage.setItem('portfolio-theme', theme)
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#09090b' : '#f6f5f2',
    )
  }, [theme])

  useEffect(() => {
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      anchors: { offset: -63 },
    })
    let frameId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frameId = window.requestAnimationFrame(raf)
    }

    frameId = window.requestAnimationFrame(raf)
    return () => {
      window.cancelAnimationFrame(frameId)
      lenis.destroy()
    }
  }, [prefersReducedMotion])

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(
      '#about, #work, #stack, #repositories, #contact',
    )
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (current) setActiveSection(current.target.id)
      },
      { rootMargin: '-28% 0px -62% 0px', threshold: [0, 0.15, 0.35, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [mobileMenuOpen])

  const closeMenu = () => setMobileMenuOpen(false)
  const moveMagnet = (
    event: PointerEvent<HTMLElement>,
    x: typeof heroCtaX,
    y: typeof heroCtaY,
  ) => {
    if (prefersReducedMotion || event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - (bounds.left + bounds.width / 2)) * 0.13)
    y.set((event.clientY - (bounds.top + bounds.height / 2)) * 0.13)
  }
  const resetMagnet = (x: typeof heroCtaX, y: typeof heroCtaY) => {
    x.set(0)
    y.set(0)
  }
  const updateSpotlight = (event: PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
  }

  return (
    <MotionConfig reducedMotion="user">
      <>
      <motion.div
        className="reading-progress"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <AnimatePresence>
        {loaderVisible && (
          <motion.div
            className="intro-curtain"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
            aria-hidden="true"
          >
            <motion.div
              className="loader-mark"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <span className="loader-orbit" aria-hidden="true">
                <span className="loader-orbit-halo" />
                <span className="loader-orbit-ring" />
                <span className="loader-orbit-tracer"><i /></span>
                <span className="loader-orbit-core">w</span>
              </span>
              <span className="loader-line"><i /></span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
        <div className="header-inner">
          <a className="wordmark" href="#home" aria-label="Wajeeh, home" onClick={closeMenu}>
            <span className="wordmark-mark">w</span>
            <span>wajeeh<span className="wordmark-period">.</span></span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav
            className={mobileMenuOpen ? 'main-nav is-open' : 'main-nav'}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            <a href="#about" aria-current={activeSection === 'about' ? 'location' : undefined} onClick={closeMenu}>About</a>
            <a href="#work" aria-current={activeSection === 'work' || activeSection === 'repositories' ? 'location' : undefined} onClick={closeMenu}>Selected work</a>
            <a href="#stack" aria-current={activeSection === 'stack' ? 'location' : undefined} onClick={closeMenu}>Toolkit</a>
            <button
              className="theme-toggle"
              type="button"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
            >
              <span className="theme-icon-stage" aria-hidden="true">
                <Sun className={`theme-glyph theme-glyph-sun${theme === 'light' ? ' is-active' : ''}`} size={16} />
                <Moon className={`theme-glyph theme-glyph-moon${theme === 'dark' ? ' is-active' : ''}`} size={16} />
              </span>
            </button>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>
              Let&apos;s connect <ArrowUpRight size={14} />
            </a>
          </nav>
        </div>
      </header>

      <main className="w-full">
        <motion.section
          className="hero section-wrap"
          id="home"
          initial="hidden"
          animate="visible"
          variants={staggerVariants}
        >
          <motion.div
            className="hero-aurora"
            aria-hidden="true"
            style={{ y: prefersReducedMotion ? 0 : heroParallaxY }}
          >
            <motion.span
              className="hero-aurora-cloud hero-aurora-violet"
              animate={prefersReducedMotion ? undefined : { x: [0, 28, -14, 0], y: [0, -14, 18, 0], scale: [1, 1.08, 0.96, 1] }}
              transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.span
              className="hero-aurora-cloud hero-aurora-cyan"
              animate={prefersReducedMotion ? undefined : { x: [0, -22, 16, 0], y: [0, 18, -12, 0], scale: [1, 0.94, 1.07, 1] }}
              transition={{ duration: 27, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
          <motion.div className="hero-copy" variants={revealVariants}>
            <div className="eyebrow"><span className="eyebrow-dot" /> ASPIRING FULL-STACK ENGINEER <span className="eyebrow-divider">/</span> BACKEND &amp; DATA</div>
            <motion.h1 initial="hidden" animate={loaderVisible ? 'hidden' : 'visible'} variants={headlineStagger} aria-label={headlineLines.join(' ')}>
              {headlineLines.map((line, lineIndex) => (
                <motion.span
                  className={`hero-headline-line${lineIndex === headlineLines.length - 1 ? ' serif-accent' : ''}`}
                  key={line}
                  variants={headlineStagger}
                  aria-hidden="true"
                >
                  {line.split(' ').map((word, wordIndex) => (
                    <motion.span className="hero-headline-word" key={`${word}-${wordIndex}`} variants={headlineWordVariants}>
                      {wordIndex > 0 && '\u00a0'}{word}
                    </motion.span>
                  ))}
                </motion.span>
              ))}
            </motion.h1>
            <p className="hero-description">
              Hey, I&apos;m Wajeeh — a software engineer focused on reliable backends,
              thoughtful products, and the systems that bring them together.
            </p>
            <div className="hero-actions">
              <motion.a
                className="button button-primary"
                href="#work"
                style={{ x: heroCtaX, y: heroCtaY }}
                onPointerMove={(event) => moveMagnet(event, heroCtaX, heroCtaY)}
                onPointerLeave={() => resetMagnet(heroCtaX, heroCtaY)}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.025 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 280, damping: 17 }}
              >
                <span>Explore selected work</span><ArrowDownRight size={16} />
              </motion.a>
              <a className="button button-quiet" href={`mailto:${email}`}>
                Get in touch <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <span>Currently building across APIs, data, and the web.</span>
            </div>
          </motion.div>

          <motion.div className="hero-art" variants={revealVariants} aria-label="Profile and engineering focus">
            <div className="hero-art-grid" />
            <motion.div className="hero-art-orbit hero-art-orbit-one" style={{ y: prefersReducedMotion ? 0 : orbitParallaxY }} />
            <motion.div className="hero-art-orbit hero-art-orbit-two" style={{ y: prefersReducedMotion ? 0 : orbitParallaxY }} />
            <div className="hero-status"><span className="status-live" /> LAHORE, PAKISTAN</div>
            <div
              className="hero-avatar-stage"
              onPointerEnter={(event) => setAvatarHovered(!prefersReducedMotion && event.pointerType !== 'touch')}
              onPointerLeave={() => setAvatarHovered(false)}
            >
              <motion.div
                className="avatar-orbit"
                aria-hidden="true"
                animate={{ rotate: prefersReducedMotion ? 0 : 360 }}
                transition={{
                  duration: avatarHovered ? 7 : 22,
                  repeat: prefersReducedMotion ? 0 : Infinity,
                  ease: 'linear',
                }}
              />
              <motion.div
                className="hero-avatar"
                initial={avatarHidden}
                animate={loaderVisible ? avatarHidden : avatarVisible}
                transition={prefersReducedMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 105, damping: 17, mass: 0.95, delay: 0.04 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <motion.img
                  src="https://avatars.githubusercontent.com/u/143900588?v=4"
                  alt="Muhammad Wajeeh Ur Rehman"
                  width="196"
                  height="196"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 0.92, filter: 'blur(8px) saturate(0.78) contrast(1.04)' }}
                  animate={{
                    opacity: loaderVisible ? 0 : 1,
                    scale: loaderVisible ? 0.92 : 1,
                    filter: loaderVisible
                      ? 'blur(8px) saturate(0.78) contrast(1.04)'
                      : 'blur(0px) saturate(0.78) contrast(1.04)',
                  }}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.055 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.82,
                    delay: prefersReducedMotion ? 0 : 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </motion.div>
            </div>
            <div className="hero-coordinate">31° 28&apos; N&nbsp; / &nbsp;74° 22&apos; E</div>
            <div className="floating-chip chip-top"><Code2 size={14} /> Thoughtful code</div>
            <div className="floating-chip chip-bottom"><Database size={14} /> Reliable systems</div>
            <div className="hero-art-index">WJ / 01</div>
          </motion.div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
            <span>SCROLL TO EXPLORE</span><ArrowDown size={13} />
          </a>
        </motion.section>

        <motion.section
          className="intro-section section-wrap"
          id="about"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={revealVariants}
        >
          <motion.div className="section-kicker" variants={revealVariants}><span>01</span> A LITTLE ABOUT ME</motion.div>
          <motion.div className="intro-content" variants={staggerVariants}>
            <motion.h2 variants={revealVariants}>Curiosity meets <span className="serif-accent">craft.</span></motion.h2>
            <motion.div className="intro-copy" variants={staggerVariants}>
              <motion.p variants={revealVariants}>
                Software Engineer based in Lahore. I turn complex ideas into practical
                software—from resilient sync engines to data-rich applications.
              </motion.p>
              <motion.p variants={revealVariants}>
                Versatile across Python, TypeScript, React, and .NET, with a focus on
                dependable APIs, clean architecture, and thoughtful product details.
              </motion.p>
              <motion.a className="text-link" href={profileUrl} target="_blank" rel="noreferrer" variants={revealVariants}>
                More about me on GitHub <ArrowUpRight size={14} />
              </motion.a>
            </motion.div>
          </motion.div>
          <motion.div className="values-row" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 'some' }} variants={staggerVariants}>
            <motion.div className="value-item" variants={revealVariants}><span className="value-icon"><Workflow size={17} /></span><span>Systems thinking</span></motion.div>
            <motion.div className="value-item" variants={revealVariants}><span className="value-icon"><Braces size={17} /></span><span>API-first engineering</span></motion.div>
            <motion.div className="value-item" variants={revealVariants}><span className="value-icon"><Sparkles size={17} /></span><span>Useful by design</span></motion.div>
          </motion.div>
        </motion.section>

        <motion.section
          className="work-section section-wrap"
          id="work"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={revealVariants}
        >
          <motion.div className="section-heading" variants={revealVariants}>
            <div>
              <div className="section-kicker"><span>02</span> BUILT WITH INTENTION</div>
              <h2>Selected <span className="serif-accent">work.</span></h2>
            </div>
            <a className="text-link all-work-link" href="#repositories">
              Browse all {featuredProjects.length + moreProjects.length} projects <ArrowRight size={15} />
            </a>
          </motion.div>

          <motion.div
            className="featured-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            variants={staggerVariants}
          >
            {featuredProjects.map((project, index) => (
              <motion.article
                className={`featured-card featured-card-${index + 1}`}
                key={project.repo}
                variants={revealVariants}
                onPointerMove={updateSpotlight}
              >
                <div className="featured-visual">
                  <div className="visual-topline"><span>PROJECT / {project.number}</span><span>FEATURED / 0{index + 1}</span></div>
                  <div className={`visual-motif motif-${index + 1}`} aria-hidden="true">
                    {index === 0 && (
                      <div className="sync-visual">
                        <div className="sync-node node-a"><span>A</span><i>offline</i></div>
                        <div className="sync-arrows"><span>↘</span><span>↗</span></div>
                        <div className="sync-node node-hub"><Layers3 size={22} /><i>sync core</i></div>
                        <div className="sync-arrows"><span>↙</span><span>↖</span></div>
                        <div className="sync-node node-b"><span>B</span><i>offline</i></div>
                      </div>
                    )}
                    {index === 1 && (
                      <div className="backbone-visual">
                        <div className="backbone-ring"><span className="ring-core"><Check size={24} /></span></div>
                        <div className="ring-label ring-label-one">POLICY</div>
                        <div className="ring-label ring-label-two">VERIFY</div>
                        <div className="ring-label ring-label-three">RELEASE</div>
                      </div>
                    )}
                    {index === 2 && (
                      <div className="academix-visual">
                        <div className="mini-sidebar"><span /><span /><span /><span /></div>
                        <div className="mini-dashboard">
                          <span className="mini-caption">ACADEMIC OVERVIEW</span>
                          <div className="mini-metrics"><span /><span /><span /></div>
                          <div className="mini-chart"><i /><i /><i /><i /><i /><i /><i /><i /></div>
                        </div>
                      </div>
                    )}
                    {index === 3 && (
                      <div className="traffic-visual">
                        <span className="road road-horizontal" /><span className="road road-vertical" />
                        <span className="traffic-node traffic-node-a" /><span className="traffic-node traffic-node-b" />
                        <span className="traffic-node traffic-node-c" /><span className="traffic-node traffic-node-d" />
                        <span className="traffic-signal"><i /><i /><i /></span>
                        <span className="traffic-pulse pulse-a" /><span className="traffic-pulse pulse-b" />
                      </div>
                    )}
                  </div>
                  <div className="visual-bottomline"><span>{project.tags[0]}</span><span>W. REHMAN&nbsp; / &nbsp;{project.number}</span></div>
                </div>
                <div className="featured-info">
                  <div className="featured-title-row">
                    <div><span className="project-index">{project.number}</span><h3>{project.name}</h3></div>
                    <a className="icon-link" href={`${profileUrl}/${project.repo}`} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>
                      <ArrowUpRight size={17} />
                    </a>
                  </div>
                  <p>{project.description}</p>
                  <div className="tag-row">
                    {project.tags.map((tag) => <span className="tech-tag" key={tag}>{tag}</span>)}
                    {project.demo && (
                      <a className="demo-link" href={project.demo} target="_blank" rel="noreferrer">
                        Live demo <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          className="stack-section section-wrap"
          id="stack"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={revealVariants}
        >
          <motion.div className="section-kicker" variants={revealVariants}><span>03</span> MY EVERYDAY TOOLKIT</motion.div>
          <motion.div className="stack-heading" variants={staggerVariants}>
            <motion.h2 variants={revealVariants}>Tools for the <span className="serif-accent">whole stack.</span></motion.h2>
            <motion.p variants={revealVariants}>A practical mix shaped by the projects I build — from APIs and data to polished interfaces.</motion.p>
          </motion.div>
          <motion.div className="stack-grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 'some' }} variants={staggerVariants}>
            <motion.div className="stack-group" variants={revealVariants}>
              <div className="stack-group-title"><Code2 size={15} /><span>LANGUAGES</span></div>
              <motion.div className="stack-pills" variants={staggerVariants}><motion.span variants={revealVariants}>Python</motion.span><motion.span variants={revealVariants}>TypeScript</motion.span><motion.span variants={revealVariants}>JavaScript</motion.span><motion.span variants={revealVariants}>C#</motion.span><motion.span variants={revealVariants}>SQL</motion.span></motion.div>
            </motion.div>
            <motion.div className="stack-group" variants={revealVariants}>
              <div className="stack-group-title"><Braces size={15} /><span>BACKEND &amp; DATA</span></div>
              <motion.div className="stack-pills" variants={staggerVariants}><motion.span variants={revealVariants}>FastAPI</motion.span><motion.span variants={revealVariants}>ASP.NET Core</motion.span><motion.span variants={revealVariants}>REST APIs</motion.span><motion.span variants={revealVariants}>PostgreSQL</motion.span><motion.span variants={revealVariants}>Supabase</motion.span><motion.span variants={revealVariants}>SQLite</motion.span></motion.div>
            </motion.div>
            <motion.div className="stack-group" variants={revealVariants}>
              <div className="stack-group-title"><Layers3 size={15} /><span>FRONTEND</span></div>
              <motion.div className="stack-pills" variants={staggerVariants}><motion.span variants={revealVariants}>React</motion.span><motion.span variants={revealVariants}>Next.js</motion.span><motion.span variants={revealVariants}>Angular</motion.span><motion.span variants={revealVariants}>HTML &amp; CSS</motion.span><motion.span variants={revealVariants}>Tailwind CSS</motion.span></motion.div>
            </motion.div>
            <motion.div className="stack-group" variants={revealVariants}>
              <div className="stack-group-title"><Workflow size={15} /><span>TOOLS &amp; DELIVERY</span></div>
              <motion.div className="stack-pills" variants={staggerVariants}><motion.span variants={revealVariants}>Docker</motion.span><motion.span variants={revealVariants}>GitHub Actions</motion.span><motion.span variants={revealVariants}>Vercel</motion.span><motion.span variants={revealVariants}>Postman</motion.span><motion.span variants={revealVariants}>Swagger</motion.span></motion.div>
            </motion.div>
          </motion.div>
          <motion.p className="stack-footnote" variants={revealVariants}>Based on the languages, frameworks, and tools documented across my public projects and profile.</motion.p>
        </motion.section>

        <motion.section
          className="repositories-section section-wrap"
          id="repositories"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={revealVariants}
        >
          <motion.div className="section-heading repository-heading" variants={revealVariants}>
            <div>
              <div className="section-kicker"><span>04</span> THE REST OF THE WORK</div>
              <h2>More <span className="serif-accent">experiments.</span></h2>
            </div>
            <span className="repo-count">{String(moreProjects.length).padStart(2, '0')} <span>MORE PROJECTS</span></span>
          </motion.div>
          <div className="filter-row" role="group" aria-label="Filter repositories by technology">
            {filters.map((filter) => (
              <button
                className={activeFilter === filter ? 'filter-chip is-active' : 'filter-chip'}
                key={filter}
                type="button"
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {activeFilter === filter && (
                  <motion.span
                    className="filter-indicator"
                    layoutId="filter-indicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="filter-label">{filter}</span>
              </button>
            ))}
          </div>
          <motion.div className="repository-grid" layout>
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <motion.article
                  className="repository-card"
                  key={project.repo}
                  layout
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={revealVariants}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.5,
                    delay: prefersReducedMotion ? 0 : index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="repository-card-top">
                    <span className="repo-number">{project.number}</span>
                    <a href={`${profileUrl}/${project.repo}`} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} repository on GitHub`}>
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-row">
                    {project.tags.map((tag) => <span className="tech-tag" key={tag}>{tag}</span>)}
                    {project.demo && <a className="demo-link" href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={12} /></a>}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
          <p className="repo-note">I&apos;ve kept the descriptions honest: StudentManagement has limited public documentation.</p>
        </motion.section>

        <motion.section
          className="contact-section section-wrap"
          id="contact"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={revealVariants}
        >
          <div className="contact-orb" aria-hidden="true"><span /><span /><span /></div>
          <motion.div className="section-kicker" variants={revealVariants}><span>05</span> HAVE A GOOD ONE IN MIND?</motion.div>
          <motion.div className="contact-content" variants={staggerVariants}>
            <motion.div variants={staggerVariants}>
              <motion.h2 variants={revealVariants}>Let&apos;s make<br /><span className="serif-accent">something matter.</span></motion.h2>
              <motion.p variants={revealVariants}>I&apos;m always glad to talk about thoughtful engineering, interesting systems, and ideas worth building.</motion.p>
            </motion.div>
            <motion.a
              className="contact-email"
              href={`mailto:${email}`}
              variants={revealVariants}
              style={{ x: contactCtaX, y: contactCtaY }}
              onPointerMove={(event) => moveMagnet(event, contactCtaX, contactCtaY)}
              onPointerLeave={() => resetMagnet(contactCtaX, contactCtaY)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 280, damping: 17 }}
            >
              <span>WRITE ME A NOTE</span><span>{email}<ArrowUpRight size={17} /></span>
            </motion.a>
          </motion.div>
          <motion.div className="contact-links" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 'some' }} variants={staggerVariants}>
            <motion.a href={profileUrl} target="_blank" rel="noreferrer" variants={revealVariants}><GitBranch size={16} /> GitHub <ArrowUpRight size={13} /></motion.a>
            <motion.a href={linkedinUrl} target="_blank" rel="noreferrer" variants={revealVariants}>LinkedIn <ArrowUpRight size={13} /></motion.a>
          </motion.div>
        </motion.section>
      </main>

      <motion.footer
        className="site-footer section-wrap"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 'some' }}
        variants={revealVariants}
      >
        <a className="wordmark footer-wordmark" href="#home"><span className="wordmark-mark">w</span><span>wajeeh<span className="wordmark-period">.</span></span></a>
        <span>Designed &amp; built with curiosity.</span>
        <a className="back-to-top" href="#home">BACK TO TOP <ArrowUpRight size={12} /></a>
      </motion.footer>
      </>
    </MotionConfig>
  )
}

export default App
