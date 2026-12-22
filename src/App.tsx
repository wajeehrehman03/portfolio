import { useState } from 'react'
import {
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
  Workflow,
  X,
} from 'lucide-react'
import './App.css'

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
  {
    name: 'Subzero Scrapy',
    repo: 'Subzero_Scrapy',
    description:
      'A Scrapy internship-hiring task submission. The public repository contains a packaged submission archive rather than a project README.',
    tags: ['Python', 'Scrapy'],
    category: 'Python',
    number: '08',
  },
  {
    name: 'CODSOFT',
    repo: 'CODSOFT',
    description:
      'A C++ programming internship collection with small console projects, including a calculator and a Tic-Tac-Toe game.',
    tags: ['C++', 'Console applications'],
    category: 'Other',
    number: '09',
  },
  {
    name: 'Wajeeh',
    repo: 'Wajeeh',
    description:
      'A minimal public repository shell with no source files or README available to describe a project.',
    tags: ['Undocumented'],
    category: 'Other',
    number: '10',
  },
]

const filters = ['All', 'TypeScript', 'Python', 'C#', 'Web', 'Other']
const profileUrl = 'https://github.com/wajeehrehman03'
const linkedinUrl = 'https://www.linkedin.com/in/wajeeh-ur-rehman-3276a7232/'
const email = 'mwajeeh.urrehman@gmail.com'

function App() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const visibleProjects =
    activeFilter === 'All'
      ? moreProjects
      : moreProjects.filter((project) => project.category === activeFilter)

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <>
      <header className="site-header mx-auto w-full">
        <a className="wordmark" href="#home" aria-label="Wajeeh, home" onClick={closeMenu}>
          <span className="wordmark-mark">w</span>
          <span>wajeeh<span className="wordmark-period">.</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={mobileMenuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Selected work</a>
          <a href="#stack" onClick={closeMenu}>Toolkit</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let&apos;s connect <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main className="w-full">
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> ASPIRING FULL-STACK ENGINEER · BACKEND &amp; DATA SYSTEMS</div>
            <h1>
              I build software
              <br />
              that <span className="serif-accent">keeps its promises.</span>
            </h1>
            <p className="hero-description">
              Hey, I&apos;m Wajeeh — a software engineer focused on reliable backends,
              thoughtful products, and the systems that bring them together.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowDownRight size={16} />
              </a>
              <a className="button button-quiet" href={`mailto:${email}`}>
                Get in touch <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <span>Currently building across APIs, data, and the web.</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Profile photograph and engineering interests">
            <div className="art-grid" />
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="orbit-tag orbit-tag-top"><Code2 size={14} /> Thoughtful code</div>
            <div className="orbit-tag orbit-tag-bottom"><Database size={14} /> Reliable systems</div>
            <div className="avatar-frame">
              <img
                src="https://avatars.githubusercontent.com/u/143900588?v=4"
                alt="Muhammad Wajeeh Ur Rehman"
                referrerPolicy="no-referrer"
              />
              <div className="avatar-caption">
                <span>Muhammad Wajeeh Ur Rehman</span>
                <span>Lahore, Pakistan <span aria-hidden="true">↗</span></span>
              </div>
            </div>
            <div className="art-coordinate">31° 28&apos; N&nbsp; / &nbsp;74° 22&apos; E</div>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
            <span>SCROLL TO EXPLORE</span><ArrowDownRight size={14} />
          </a>
        </section>

        <section className="intro-section section-wrap" id="about">
          <div className="section-kicker"><span>01</span> A LITTLE ABOUT ME</div>
          <div className="intro-content">
            <h2>Curiosity meets <span className="serif-accent">craft.</span></h2>
            <div className="intro-copy">
              <p>
                I&apos;m a final-year Software Engineering student at the University of
                Management and Technology in Lahore. I enjoy turning complex ideas
                into useful software — from resilient sync engines to data-rich
                applications.
              </p>
              <p>
                Python is my strongest language, but I work comfortably across
                TypeScript, React, and .NET. I care about dependable APIs, clear
                architecture, and the details that make a product feel considered.
              </p>
              <a className="text-link" href={profileUrl} target="_blank" rel="noreferrer">
                More about me on GitHub <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <div className="values-row">
            <div className="value-item"><span className="value-icon"><Workflow size={17} /></span><span>Systems thinking</span></div>
            <div className="value-item"><span className="value-icon"><Braces size={17} /></span><span>API-first engineering</span></div>
            <div className="value-item"><span className="value-icon"><Sparkles size={17} /></span><span>Useful by design</span></div>
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div>
              <div className="section-kicker"><span>02</span> BUILT WITH INTENTION</div>
              <h2>Selected <span className="serif-accent">work.</span></h2>
            </div>
            <a className="text-link all-work-link" href="#repositories">
              Browse all 10 repositories <ArrowRight size={15} />
            </a>
          </div>

          <div className="featured-grid">
            {featuredProjects.map((project, index) => (
              <article className={`featured-card featured-card-${index + 1}`} key={project.repo}>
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
              </article>
            ))}
          </div>
        </section>

        <section className="stack-section section-wrap" id="stack">
          <div className="section-kicker"><span>03</span> MY EVERYDAY TOOLKIT</div>
          <div className="stack-heading">
            <h2>Tools for the <span className="serif-accent">whole stack.</span></h2>
            <p>A practical mix shaped by the projects I build — from APIs and data to polished interfaces.</p>
          </div>
          <div className="stack-grid">
            <div className="stack-group">
              <div className="stack-group-title"><Code2 size={15} /><span>LANGUAGES</span></div>
              <div className="stack-pills"><span>Python</span><span>TypeScript</span><span>JavaScript</span><span>C#</span><span>C++</span><span>SQL</span></div>
            </div>
            <div className="stack-group">
              <div className="stack-group-title"><Braces size={15} /><span>BACKEND &amp; DATA</span></div>
              <div className="stack-pills"><span>FastAPI</span><span>ASP.NET Core</span><span>REST APIs</span><span>PostgreSQL</span><span>Supabase</span><span>SQLite</span></div>
            </div>
            <div className="stack-group">
              <div className="stack-group-title"><Layers3 size={15} /><span>FRONTEND</span></div>
              <div className="stack-pills"><span>React</span><span>Next.js</span><span>Angular</span><span>HTML &amp; CSS</span><span>Tailwind CSS</span></div>
            </div>
            <div className="stack-group">
              <div className="stack-group-title"><Workflow size={15} /><span>TOOLS &amp; DELIVERY</span></div>
              <div className="stack-pills"><span>Docker</span><span>GitHub Actions</span><span>Vercel</span><span>Postman</span><span>Swagger</span></div>
            </div>
          </div>
          <p className="stack-footnote">Based on the languages, frameworks, and tools documented across my public projects and profile.</p>
        </section>

        <section className="repositories-section section-wrap" id="repositories">
          <div className="section-heading repository-heading">
            <div>
              <div className="section-kicker"><span>04</span> THE REST OF THE WORK</div>
              <h2>More <span className="serif-accent">experiments.</span></h2>
            </div>
            <span className="repo-count">06 <span>MORE REPOSITORIES</span></span>
          </div>
          <div className="filter-row" role="group" aria-label="Filter repositories by technology">
            {filters.map((filter) => (
              <button
                className={activeFilter === filter ? 'filter-chip is-active' : 'filter-chip'}
                key={filter}
                type="button"
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="repository-grid">
            {visibleProjects.map((project) => (
              <article className="repository-card" key={project.repo}>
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
              </article>
            ))}
          </div>
          <p className="repo-note">I&apos;ve kept the descriptions honest: a couple of older repositories have little or no public documentation.</p>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-orb" aria-hidden="true"><span /><span /><span /></div>
          <div className="section-kicker"><span>05</span> HAVE A GOOD ONE IN MIND?</div>
          <div className="contact-content">
            <div>
              <h2>Let&apos;s make<br /><span className="serif-accent">something matter.</span></h2>
              <p>I&apos;m always glad to talk about thoughtful engineering, interesting systems, and ideas worth building.</p>
            </div>
            <a className="contact-email" href={`mailto:${email}`}>
              <span>WRITE ME A NOTE</span><span>{email}<ArrowUpRight size={17} /></span>
            </a>
          </div>
          <div className="contact-links">
            <a href={profileUrl} target="_blank" rel="noreferrer"><GitBranch size={16} /> GitHub <ArrowUpRight size={13} /></a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark footer-wordmark" href="#home"><span className="wordmark-mark">w</span><span>wajeeh<span className="wordmark-period">.</span></span></a>
        <span>Designed &amp; built with curiosity.</span>
        <a className="back-to-top" href="#home">BACK TO TOP <ArrowUpRight size={12} /></a>
      </footer>
    </>
  )
}

export default App
