'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'

/* ─── NAV DATA ──────────────────────────────────────────────────────── */
const NAV_ITEMS = [
  { id: 'about',      label: 'About',              slug: '' },
  { id: 'education',  label: 'Education',           slug: 'education' },
  { id: 'projects',   label: 'Projects & Research', slug: 'projects' },
  { id: 'experience', label: 'Experience',          slug: 'experience' },
  { id: 'personal',   label: 'Personal',            slug: 'personal' },
  { id: 'contact',    label: 'Contact',             slug: 'contact' },
]

/* ─── CONTENT DATA ──────────────────────────────────────────────────── */
const SKILLS = ['Python', 'SQL', 'Advanced Excel', 'Power BI', 'Tableau']

const EDUCATION = [
  {
    degree: 'Post Graduate Diploma in Management Analytics',
    institution: 'Mount Carmel College Autonomous',
    year: 'Graduated 2024',
    detail: 'Specialisation in Business Analytics, Data Strategy & Management Intelligence',
  },
  {
    degree: 'BE in Computer Science',
    institution: 'Cambridge Institute of Technology',
    year: 'Graduated 2023',
    detail: 'Foundations in Algorithms, AI, Database Systems & Software Engineering',
  },
]

const SKILL_GROUPS = {
  'Languages':          ['Python', 'R', 'SQL (MySQL)'],
  'Analytics & ML':     ['Pandas · NumPy', 'Scikit-learn', 'TensorFlow · Keras', 'ARIMA · Time-Series', 'K-Means Clustering'],
  'BI & Visualisation': ['Power BI (DAX)', 'Tableau', 'Matplotlib · Seaborn', 'Advanced Excel'],
}

const CERTIFICATIONS = [
  { name: 'Google Advanced Data Analytics', issuer: 'Google', year: '2024' },
]

const PROJECTS = [
  {
    title: 'UK Supply Chain Disruption Tracker',
    tag: 'Business Analytics · Forecasting',
    year: 'May 2026',
    type: 'Independent Research',
    image: '/projects/project1.gif',
    link: 'https://github.com/angelvbenit/uk-supply-chain-disruption-tracker',
    bullets: [
      'Engineered an end-to-end data pipeline ingesting 300k+ records from four UK government sources (ONS, HMRC, DfT) with checkpoint recovery & OData pagination.',
      'Built a composite economic model using min-max scaling & weighted averages to produce a unified monthly "Disruption Score" (0–100).',
      'Trained & validated an ARIMA time-series model achieving 2.94% MAPE on a 12-month held-out test set.',
      'Designed a 2-page interactive Power BI dashboard with DAX measures, temporal era slicers, and a localised heatmap.',
    ],
    stack: ['Python', 'ARIMA', 'Power BI', 'DAX', 'ONS API', 'OData'],
  },
  {
    title: 'Global Restaurant Analytics Dashboard',
    tag: 'BI · Power BI',
    year: 'May 2026',
    type: 'Zomato Network',
    image: '/projects/project2.gif',
    link: 'https://github.com/angelvbenit/zomato-analytics-powerbi',
    bullets: [
      'Engineered a multi-source ETL pipeline & Star Schema in Power Query; normalised tables, cleaned nulls, built a DAX-driven Calendar dimension.',
      'Developed CALCULATE, DIVIDE & complex SWITCH measures for dynamic price buckets and engagement metrics.',
      'Designed a dark-theme 2-page UI with KPI ribbon, geospatial maps & scatter plots.',
    ],
    stack: ['Power BI', 'Power Query', 'DAX', 'Star Schema', 'ETL'],
  },
  {
    title: 'Sales Trend Analysis & Forecasting',
    tag: 'Forecasting · Tableau',
    year: 'Mar – May 2024',
    type: 'Local Retail Client',
    image: '/projects/project3.jpg',
    link: 'https://github.com/angelvbenit/TrendAnalysisAndSalesForecast',
    bullets: [
      'Built an ARIMA-based 30-day retail forecasting framework in Python establishing a 5,346-unit baseline.',
      'Created Tableau dashboards surfacing revenue seasonality and a record ₹470K+ single-day peak on December 31st.',
    ],
    stack: ['Python', 'ARIMA', 'Tableau', 'PyCharm'],
  },
  {
    title: 'Attendance Management via Facial Recognition',
    tag: 'Computer Vision · AI',
    year: '2023',
    type: 'Academic Project',
    image: '/projects/project4.jpg',
    link: 'https://github.com/angelvbenit/Attendance-Management-Using-Face-Recognition',
    bullets: [
      'Built a face-recognition attendance system in Python/OpenCV achieving 90%+ accuracy.',
      'Evaluated 200+ images using LBPH & Haar Cascade algorithms.',
    ],
    stack: ['Python', 'OpenCV', 'LBPH', 'Haar Cascade'],
  },
]

const RESEARCH = [
  {
    title: 'Non-Fungible Tokens in the Evolution of Blockchain Technology',
    venue: 'International Conference on Data Driven Sustainable Business Practices During Turbulent Times',
    year: '2023',
    award: 'Best Paper Award',
    authors: 'Angel Benit Veronica J.',
    abstract: 'An examination of NFT paradigms within the broader evolution of blockchain infrastructure, exploring economic mechanisms, ownership provenance, and digital scarcity as emerging asset classes during periods of market volatility.',
    stack: [],
  },
  {
    title: 'Brand Perception and Social Media Engagement',
    venue: 'National Conference on Innovation and Entrepreneurship',
    year: 'Dec 22, 2023',
    award: '',
    authors: 'Angel Benit Veronica J.',
    abstract: 'Investigated the relationship between social media engagement and brand perception using statistical methods in RStudio, analysing survey data to identify factors influencing brand loyalty and consumer recommendations.',
    stack: ['RStudio', 'SPSS', 'Statistical Analysis'],
  },
  {
    title: 'Effectiveness of Online Learning Tools and their Impact on Employee Performance',
    venue: 'Innovation and Digital Transformation — Saksham 2023',
    year: 'Nov 15, 2023',
    award: '',
    authors: 'Angel Benit Veronica J.',
    abstract: 'Analyses the impact of virtual learning resources on workforce productivity using primary data from participant profiles and secondary data from assessments. Employs regression analysis, correlation tests, SPSS for Likert scale responses, and respondent profiling.',
    stack: ['RStudio', 'SPSS', 'Regression Analysis', 'Likert Scale'],
  },
]

const EXPERIENCE = [
  {
    role: 'Data Science Intern',
    company: 'Ministry of Defence, Govt. of India',
    period: 'February – April 2023',
    bullets: [
      'Designed and trained a 6-layer CNN for image classification achieving 87% average and 97.4% peak accuracy.',
      'Optimised model with dropout, batch normalisation & early stopping for efficient CPU-based training.',
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'CNN', 'OpenCV'],
  },
  {
    role: 'Data Analyst Intern',
    company: "Rangson's Aerospace Pvt Ltd",
    period: 'June – July 2023',
    bullets: [
      'Applied K-Means clustering on 200 customer records segmenting shoppers into five actionable groups using income, age & spending score.',
      'Visualised 2D & 3D clusters using Python, Matplotlib & Seaborn, enabling data-driven retail strategies.',
    ],
    stack: ['Python', 'Scikit-learn', 'K-Means', 'Matplotlib', 'Seaborn'],
  },
]

const INTERESTS = ['Sketching', 'Chess', 'Classical Music', 'Visual Storytelling']

/* ─── HOOKS ─────────────────────────────────────────────────────────── */
function useActiveSection() {
  const [active, setActive] = useState('about')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            setActive(e.target.id)
            const item = NAV_ITEMS.find(n => n.id === e.target.id)
            window.history.replaceState(null, '', item?.slug ? `/${item.slug}` : '/')
          }
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )
    NAV_ITEMS.map(n => document.getElementById(n.id)).filter(Boolean).forEach(el => io.observe(el!))
    return () => io.disconnect()
  }, [])
  return active
}

function useScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const fn = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setP(max > 0 ? window.scrollY / max : 0)
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return p
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('anim-fade-up')
          io.unobserve(e.target)
        }
      }),
      { rootMargin: '0px 0px -80px 0px', threshold: 0.05 }
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* ─── SECTION LABEL ─────────────────────────────────────────────────── */
function SectionLabel({ label }: { label: string }) {
  return (
    <div style={{
      width: '100%',
      background: '#2A1B18',
      padding: '40px 20px',
      textAlign: 'center',
      marginBottom: '64px',
      borderTop: '1.5px solid rgba(139, 99, 72, 0.4)',
      borderBottom: '1.5px solid rgba(139, 99, 72, 0.4)',
      boxShadow: 'inset 0 0 30px rgba(0,0,0,0.4)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px',
      position: 'relative',
      zIndex: 10,
    }}>
      <div style={{ color: '#A07050', letterSpacing: '0.4em', fontSize: '14px', opacity: 0.85, userSelect: 'none' }}>
        ⚜ ─── ✦ ─── ⚜
      </div>
      <h2 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 'clamp(2rem, 5vw, 3.8rem)',
        fontWeight: 700,
        margin: 0,
        lineHeight: 1,
        whiteSpace: 'nowrap',
        background: 'linear-gradient(135deg, #FFE8D6 0%, #E0B080 25%, #FFFBF5 50%, #B88640 75%, #FFE8D6 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        filter: 'drop-shadow(0px 2px 12px rgba(255, 235, 200, 0.45))',
        letterSpacing: '0.02em',
      }}>
        {label}
      </h2>
      <div style={{ color: '#A07050', letterSpacing: '0.4em', fontSize: '14px', opacity: 0.85, userSelect: 'none' }}>
        ⚜ ─── ✦ ─── ⚜
      </div>
    </div>
  )
}

/* ─── NAVIGATION ────────────────────────────────────────────────────── */
function Nav({ active }: { active: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: '#3D2A25',
      boxShadow: '0 4px 30px rgba(0,0,0,0.12)',
      borderBottom: '1px solid rgba(230,215,206,0.12)',
    }}>
      <div style={{
        maxWidth: '1280px', margin: '0 auto',
        padding: '0 24px',
        height: '72px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
      }}>
        {/* Desktop nav */}
        <ul style={{ alignItems: 'center', gap: '36px', listStyle: 'none' }} className="hidden md:flex">
          {NAV_ITEMS.map(item => {
            const isActive = active === item.id
            return (
              <li key={item.id} style={{ position: 'relative' }} className="nav-li">
                <button
                  onClick={() => scrollTo(item.id)}
                  style={{
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: isActive ? '#A07050' : '#E6D7CE',
                    padding: '8px 0',
                    position: 'relative',
                    transition: 'all 0.3s ease',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    textShadow: isActive ? '0 0 10px rgba(255,180,100,0.8)' : 'none',
                  }}
                  onMouseEnter={e => { if (!isActive) { e.currentTarget.style.color = '#A07050'; e.currentTarget.style.textShadow = '0 0 10px rgba(255,180,100,0.8)' } }}
                  onMouseLeave={e => { if (!isActive) { e.currentTarget.style.color = '#E6D7CE'; e.currentTarget.style.textShadow = 'none' } }}
                >
                  {item.label}
                  <span className={`laser-underline ${isActive ? 'active' : ''}`} />
                </button>
              </li>
            )
          })}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          style={{ cursor: 'pointer', background: 'none', border: 'none', padding: '8px' }}
        >
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: 'block', height: '1.5px', background: '#E6D7CE',
              width: i === 1 ? (menuOpen ? '24px' : '16px') : '24px',
              transform:
                menuOpen && i === 0 ? 'rotate(45deg) translate(5px,5px)' :
                menuOpen && i === 2 ? 'rotate(-45deg) translate(5px,-5px)' :
                menuOpen && i === 1 ? 'scaleX(0)' : 'none',
              transition: 'all 0.3s',
            }} />
          ))}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div style={{
        maxHeight: menuOpen ? '420px' : '0',
        overflow: 'hidden',
        transition: 'max-height 0.5s ease',
        background: '#3D2A25',
      }} className="md:hidden">
        <div style={{ padding: '20px 24px 28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              style={{
                textAlign: 'left',
                fontFamily: 'Manrope, sans-serif',
                fontSize: '13px',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: active === item.id ? '#A07050' : '#E6D7CE',
                background: 'none', border: 'none', cursor: 'pointer',
                transition: 'color 0.3s',
                padding: '4px 0',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

/* ─── PROGRESS INDICATOR ────────────────────────────────────────────── */
function ProgressIndicator({ active }: { active: string }) {
  return (
    <div
      style={{
        position: 'fixed', left: '20px', top: '50%',
        transform: 'translateY(-50%)', zIndex: 50,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0,
      }}
      className="hidden lg:flex"
    >
      {NAV_ITEMS.map((item, i) => {
        const isActive = active === item.id
        return (
          <div key={item.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {i > 0 && (
              <div style={{
                width: '1px', height: '28px',
                background: isActive ? 'var(--gold-dim)' : 'var(--border)',
                transition: 'background 0.5s',
              }} />
            )}
            <button
              onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
              title={item.label}
              style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <span style={{
                fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', letterSpacing: '0.15em',
                color: isActive ? 'var(--gold-bright)' : 'var(--gold-dim)',
                opacity: isActive ? 1 : 0.45, transition: 'all 0.4s',
              }}>0{i + 1}</span>
              <span style={{
                display: 'block',
                width: isActive ? '6px' : '3px', height: isActive ? '6px' : '3px',
                borderRadius: '50%',
                background: isActive ? 'var(--gold)' : 'var(--gold-dim)',
                opacity: isActive ? 1 : 0.35,
                boxShadow: isActive ? '0 0 6px rgba(139,99,72,0.5)' : 'none',
                transition: 'all 0.4s',
              }} />
            </button>
          </div>
        )
      })}
    </div>
  )
}

/* ─── TOP PROGRESS BAR ──────────────────────────────────────────────── */
function ProgressBar({ progress }: { progress: number }) {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: '2px', zIndex: 200, background: 'var(--border)' }}>
      <div style={{
        height: '100%', width: `${progress * 100}%`,
        background: 'linear-gradient(90deg,var(--gold-dim),var(--gold),var(--gold-bright))',
        transition: 'width 0.1s',
        boxShadow: '0 0 8px rgba(139,99,72,0.4)',
      }} />
    </div>
  )
}

/* ─── SECTION: ABOUT ────────────────────────────────────────────────── */
function SectionAbout() {
  const [polaroidHovered, setPolaroidHovered] = useState(false)

  return (
    <section
      id="about"
      className="section-full"
      style={{
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        minHeight: '100vh', padding: '140px 0 100px',
        position: 'relative', overflow: 'hidden',
      }}
    >
      <div style={{
        maxWidth: '1280px', width: '100%', margin: '0 auto',
        padding: '0 24px', position: 'relative', zIndex: 10,
      }}>

        {/* ── Responsive grid: stacks on mobile, side-by-side on desktop ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '48px',
          alignItems: 'center',
        }}>

          {/* LEFT — text */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>

            <div className="reveal delay-100" style={{ marginBottom: '16px', width: '100%', display: 'flex', justifyContent: 'center' }}>
              <h1 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 500,
                fontSize: 'clamp(1.8rem, 5vw, 3.5rem)',
                lineHeight: 1.1,
                letterSpacing: '-0.01em',
                color: 'var(--text)',
                margin: 0,
              }}>
                Angel Benit Veronica J.
              </h1>
            </div>

            {/* Magazine-style Subtitle with Flanking Ornaments */}
            <div className="reveal delay-200" style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              width: '100%',
              maxWidth: '600px',
              marginBottom: '32px'
            }}>
              <div style={{ flex: 1, height: '1px', background: 'rgba(160,112,80,0.4)' }} />
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.2rem', color: 'var(--gold)', lineHeight: 1 }}>⚜</span>
              <span style={{
                fontFamily: 'Manrope, sans-serif',
                fontSize: 'clamp(9px, 1vw, 12px)',
                fontWeight: 600,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--gold-dim)',
                whiteSpace: 'nowrap',
                padding: '0 4px'
              }}>
                Data Analytics & Business Intelligence Enthusiast
              </span>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '1.2rem', color: 'var(--gold)', lineHeight: 1 }}>⚜</span>
              <div style={{ flex: 1, height: '1px', background: 'rgba(160,112,80,0.4)' }} />
            </div>

            <p className="reveal delay-400" style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              fontSize: 'clamp(1.05rem, 2vw, 1.45rem)',
              lineHeight: 1.75,
              letterSpacing: '0.03em',
              color: 'var(--text-dim)',
              maxWidth: '540px',
              marginBottom: '36px',
            }}>
              Bridging the gap between raw data and business strategy. I translate complex numbers into clear, actionable insights with the precision of a scientist and the eye of a designer.
            </p>

            {/* Skill tags */}
            <div className="reveal delay-500" style={{
              display: 'flex', flexWrap: 'wrap', gap: '10px',
              justifyContent: 'center', marginBottom: '40px',
            }}>
              {SKILLS.map(tag => (
                <span
                  key={tag}
                  style={{
                    fontFamily: 'Manrope, sans-serif',
                    fontSize: 'clamp(11px, 1.2vw, 13px)',
                    fontWeight: 500,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    padding: '8px 18px',
                    border: '0.5px solid rgba(139, 99, 72, 0.4)',
                    color: 'var(--text-dim)',
                    background: 'transparent',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.backgroundColor = '#2A1B18'
                    e.currentTarget.style.color = '#EDE0D6'
                    e.currentTarget.style.borderColor = 'var(--gold)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.backgroundColor = 'transparent'
                    e.currentTarget.style.color = 'var(--text-dim)'
                    e.currentTarget.style.borderColor = 'rgba(139, 99, 72, 0.4)'
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Contact links */}
            <div className="reveal delay-600" style={{
              display: 'flex', flexWrap: 'wrap',
              justifyContent: 'center', alignItems: 'center', gap: '20px',
            }}>
              {[
                { label: 'angelvbenit@gmail.com', href: 'https://mail.google.com/mail/?view=cm&to=angelvbenit@gmail.com' },
                { label: 'LinkedIn ↗', href: 'https://linkedin.com/in/angelvbenit/' },
                { label: 'Medium ↗', href: 'https://medium.com/@angelvbenit' },
                { label: 'GitHub ↗', href: 'https://github.com/angelvbenit' },
              ].map((l, i) => (
                <a
                  key={i}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: 'clamp(10px, 1.1vw, 11px)',
                    fontWeight: 600,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--gold-dim)',
                    textDecoration: 'none',
                    transition: 'color 0.3s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold-bright)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--gold-dim)')}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT — Monogram Crest with hover rotate */}
          <div
            className="reveal delay-300 polaroid-wrapper"
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            <div
              onMouseEnter={() => setPolaroidHovered(true)}
              onMouseLeave={() => setPolaroidHovered(false)}
              style={{
                position: 'relative',
                padding: '16px 16px 50px 16px',
                background: '#FDFCF0',
                boxShadow: polaroidHovered
                  ? '0 40px 80px -12px rgba(42, 27, 24, 0.22), 0 12px 24px -5px rgba(0,0,0,0.1)'
                  : '0 30px 60px -12px rgba(42, 27, 24, 0.15), 0 8px 16px -5px rgba(0,0,0,0.08)',
                borderRadius: '2px',
                transform: polaroidHovered ? 'rotate(0deg) translateY(-4px)' : 'rotate(1deg)',
                transition: 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.5s ease',
                cursor: 'default',
                maxWidth: '300px',
                width: '100%',
              }}
            >
              <div style={{
                position: 'relative',
                width: '100%',
                paddingBottom: '130%', /* aspect ratio ~3:4 */
                overflow: 'hidden',
                border: '1px solid rgba(0,0,0,0.04)',
              }}>
                {/* Monogram Crest Base */}
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0, bottom: 0,
                  border: '1px solid rgba(139, 99, 72, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#FAF9F2',
                  margin: '12px'
                }}>
                  {/* Inner decorative border */}
                  <div style={{
                    position: 'absolute',
                    inset: '6px',
                    border: '1px solid rgba(139, 99, 72, 0.12)',
                  }} />
                  {/* Ornate AVB */}
                  <span style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 'clamp(3.5rem, 6vw, 4.8rem)',
                    fontWeight: 400,
                    letterSpacing: '-0.03em',
                    background: 'linear-gradient(135deg, #8B6348 0%, #D4A373 50%, #6E4933 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0px 4px 12px rgba(139, 99, 72, 0.15))',
                    userSelect: 'none'
                  }}>
                    AVB
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ─── SECTION: EDUCATION ────────────────────────────────────────────── */
function SectionEducation() {
  return (
    <section id="education" className="section-full" style={{ padding: '20px 0 80px', position: 'relative' }}>
      <SectionLabel label="Education" />
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>

        {/* Edu cards — 1 col on mobile, 2 on desktop */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
        }}>
          {EDUCATION.map((edu, i) => (
            <div
              key={i}
              className="card-shimmer reveal"
              style={{
                background: 'var(--bg)', padding: '40px',
                borderRadius: '6px', border: '1px solid var(--border)',
                outline: '1px solid transparent', transition: 'all 0.4s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--bg-panel)'
                e.currentTarget.style.borderColor = 'var(--gold)'
                e.currentTarget.style.outline = '1px solid var(--gold-dim)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--bg)'
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.outline = '1px solid transparent'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)' }}>{edu.year}</span>
              </div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 'clamp(1.3rem, 2.5vw, 1.6rem)', lineHeight: 1.25, color: 'var(--text)', marginBottom: '10px' }}>{edu.degree}</h3>
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', fontWeight: 600, color: 'var(--gold)', marginBottom: '20px' }}>{edu.institution}</p>
              <div className="rule-gold" style={{ marginBottom: '18px' }} />
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', lineHeight: 1.8, color: 'var(--text-dim)' }}>{edu.detail}</p>
            </div>
          ))}
        </div>

        {/* Skills */}
        <div className="reveal" style={{ marginTop: '64px' }}>
          <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 700, color: 'var(--text)', marginBottom: '28px', textAlign: 'center' }}>Technical Skills Framework</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            {Object.entries(SKILL_GROUPS).map(([cat, items]) => (
              <div key={cat} style={{ background: 'var(--bg)', padding: '28px', borderRadius: '6px', border: '1px solid var(--border)' }}>
                <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '16px' }}>{cat}</p>
                {items.map(item => (
                  <p key={item} style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', color: 'var(--text-dim)', marginBottom: '8px' }}>{item}</p>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Certification */}
        <div className="reveal" style={{ marginTop: '24px' }}>
          {CERTIFICATIONS.map((c, i) => (
            <div key={i} style={{
              display: 'flex', flexWrap: 'wrap', alignItems: 'center',
              justifyContent: 'space-between', gap: '12px',
              padding: '20px 28px', borderRadius: '6px',
              border: '1px solid var(--border)', background: 'var(--bg)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--gold)', flexShrink: 0 }} />
                <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '16px', fontWeight: 600, color: 'var(--text)' }}>{c.name}</span>
                <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', color: 'var(--gold)' }}>— {c.issuer}</span>
              </div>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', color: 'var(--gold)' }}>{c.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── SECTION: PROJECTS & RESEARCH ─────────────────────────────────── */
function SectionProjects() {
  return (
    <section id="projects" className="section-full" style={{ padding: '20px 0 80px', position: 'relative' }}>
      <SectionLabel label="Projects & Research" />
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>

        {/* Featured project — stacks on mobile */}
        <a
          href={PROJECTS[0].link}
          target="_blank"
          rel="noopener noreferrer"
          className="card-shimmer reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 0,
            borderRadius: '6px',
            border: '1px solid var(--border)',
            marginBottom: '28px',
            textDecoration: 'none',
            background: 'var(--bg-panel)',
            transition: 'all 0.4s ease',
            overflow: 'hidden',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
        >
          <div style={{ padding: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)' }}>{PROJECTS[0].tag}</span>
              <span style={{ width: '1px', height: '12px', background: 'var(--border)' }} />
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: 'var(--gold-dim)' }}>{PROJECTS[0].type}</span>
              <span style={{ marginLeft: 'auto', fontFamily: 'JetBrains Mono, monospace', fontSize: '13px', color: 'var(--gold-dim)' }}>↗ GitHub</span>
            </div>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 'clamp(1.5rem, 3vw, 2.6rem)', lineHeight: 1.15, color: 'var(--text)', marginBottom: '24px' }}>{PROJECTS[0].title}</h3>
            <div className="rule-gold" style={{ marginBottom: '20px' }} />
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
              {PROJECTS[0].bullets.map((b, i) => (
                <li key={i} style={{ display: 'flex', gap: '12px' }}>
                  <span style={{ marginTop: '7px', width: '4px', height: '4px', borderRadius: '50%', flexShrink: 0, background: 'var(--gold-dim)' }} />
                  <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', lineHeight: 1.85, color: 'var(--text-dim)' }}>{b}</span>
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {PROJECTS[0].stack.map(s => (
                <span key={s} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', padding: '5px 10px', border: '1px solid var(--border)', color: 'var(--text-dim)' }}>{s}</span>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative', width: '100%', minHeight: '280px', background: 'var(--bg-card)', borderTop: '1px solid var(--border)', overflow: 'hidden' }}>
            {PROJECTS[0].image && (
              <Image
                src={PROJECTS[0].image}
                alt={PROJECTS[0].title}
                fill
                style={{ objectFit: 'contain', padding: '24px' }}
                unoptimized={PROJECTS[0].image.endsWith('.gif')}
              />
            )}
          </div>
        </a>

        {/* Remaining project cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '72px',
        }}>
          {PROJECTS.slice(1).map((proj, i) => (
            <a
              key={i}
              href={proj.link}
              target="_blank"
              rel="noopener noreferrer"
              className="card-shimmer reveal"
              style={{
                display: 'flex', flexDirection: 'column',
                background: 'var(--bg)', textDecoration: 'none',
                border: '1px solid var(--border)', borderRadius: '6px',
                transition: 'all 0.4s ease', minHeight: '400px', cursor: 'pointer',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-panel)'; e.currentTarget.style.borderColor = 'var(--gold)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg)'; e.currentTarget.style.borderColor = 'var(--border)' }}
            >
              <div style={{ position: 'relative', height: '200px', background: 'var(--bg-card)', overflow: 'hidden', flexShrink: 0, borderBottom: '1px solid var(--border)', borderRadius: '6px 6px 0 0' }}>
                {proj.image ? (
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    style={{ objectFit: 'cover', padding: proj.image.endsWith('.gif') ? '16px' : '0px' }}
                    unoptimized={proj.image.endsWith('.gif')}
                  />
                ) : (
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.5rem', color: 'var(--border)', opacity: 0.4 }}>✦</span>
                  </div>
                )}
              </div>
              <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)' }}>{proj.tag}</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: 'var(--gold-dim)' }}>↗</span>
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 'clamp(1.2rem, 2vw, 1.5rem)', lineHeight: 1.25, color: 'var(--text)', marginBottom: '8px' }}>{proj.title}</h3>
                <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: 'var(--gold-dim)', marginBottom: '14px' }}>{proj.type}</p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                  {proj.bullets.slice(0, 2).map((b, bi) => (
                    <li key={bi} style={{ display: 'flex', gap: '10px' }}>
                      <span style={{ marginTop: '7px', width: '3px', height: '3px', borderRadius: '50%', flexShrink: 0, background: 'var(--gold-dim)' }} />
                      <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '14px', lineHeight: 1.8, color: 'var(--text-dim)' }}>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="rule-gold" style={{ margin: '16px 0' }} />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {proj.stack.map(s => (
                    <span key={s} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 8px', background: 'rgba(200,173,152,0.3)', color: 'var(--text-dim)' }}>{s}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Research papers */}
        <SectionLabel label="Publications & Academic Papers" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {RESEARCH.map((paper, i) => (
            <div
              key={i}
              className="reveal"
              style={{ background: 'var(--bg)', padding: '40px', border: '1px solid var(--border)', borderRadius: '6px', transition: 'all 0.4s ease' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-panel)'; e.currentTarget.style.borderColor = 'var(--gold)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg)'; e.currentTarget.style.borderColor = 'var(--border)' }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '4px 10px', border: '1px solid var(--gold-dim)', color: 'var(--gold-bright)' }}>Published</span>
                {paper.award && (
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '4px 10px', background: 'rgba(139,99,72,0.1)', color: 'var(--gold-bright)' }}>🏆 {paper.award}</span>
                )}
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', color: 'var(--gold-dim)' }}>{paper.year}</span>
              </div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)', lineHeight: 1.3, color: 'var(--text)', marginBottom: '10px' }}>{paper.title}</h3>
              <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--gold-dim)', marginBottom: '16px' }}>{paper.venue}</p>
              <div className="rule-gold" style={{ marginBottom: '16px' }} />
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', lineHeight: 1.9, color: 'var(--text-dim)', maxWidth: '720px', marginBottom: paper.stack.length ? '16px' : 0 }}>{paper.abstract}</p>
              {paper.stack.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
                  {paper.stack.map(s => (
                    <span key={s} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 8px', background: 'rgba(200,173,152,0.3)', color: 'var(--text-dim)' }}>{s}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── SECTION: EXPERIENCE ───────────────────────────────────────────── */
function SectionExperience() {
  return (
    <section id="experience" className="section-full" style={{ padding: '20px 0 80px', position: 'relative' }}>
      <SectionLabel label="Experience" />
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {EXPERIENCE.map((exp, i) => (
            <div
              key={i}
              className="card-shimmer reveal"
              style={{
                display: 'grid',
                gridTemplateColumns: '280px 1fr',
                gap: 0,
                border: '1px solid var(--border)',
                borderRadius: '6px',
                overflow: 'hidden',
                transition: 'border-color 0.4s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
            >
              {/* ── LEFT PANEL: rich metadata column ── */}
              <div style={{
                background: '#2A1B18',
                padding: '40px 32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '32px',
                borderRight: '1px solid rgba(197,169,151,0.15)',
              }}>
                {/* Top: index + type */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginBottom: '20px' }}>
                    <span style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontSize: '4.5rem',
                      fontWeight: 300,
                      lineHeight: 1,
                      color: 'rgba(197,169,151,0.15)',
                      userSelect: 'none',
                    }}>
                      0{i + 1}
                    </span>
                  </div>
                  <p style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '9px',
                    letterSpacing: '0.32em',
                    textTransform: 'uppercase',
                    color: '#A07050',
                    marginBottom: '10px',
                  }}>Internship</p>
                  <p style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '11px',
                    lineHeight: 1.7,
                    color: 'rgba(230,215,206,0.6)',
                    fontWeight: 400,
                  }}>{exp.period}</p>
                </div>

                {/* Middle: decorative gold rule */}
                <div style={{
                  height: '1px',
                  background: 'linear-gradient(90deg, #A07050, transparent)',
                }} />

                {/* Bottom: stack tags */}
                <div>
                  <p style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '9px',
                    letterSpacing: '0.28em',
                    textTransform: 'uppercase',
                    color: '#A07050',
                    marginBottom: '14px',
                  }}>Stack</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {exp.stack.map(s => (
                      <span key={s} style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '9px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        padding: '4px 9px',
                        border: '1px solid rgba(160,112,80,0.35)',
                        color: 'rgba(230,215,206,0.7)',
                        borderRadius: '2px',
                      }}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── RIGHT PANEL: role + company + bullets ── */}
              <div style={{
                background: 'var(--bg)',
                padding: '40px 44px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                transition: 'background 0.4s ease',
              }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-panel)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'var(--bg)')}
              >
                <h3 style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 700,
                  fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)',
                  lineHeight: 1.15,
                  color: 'var(--text)',
                  marginBottom: '6px',
                }}>{exp.role}</h3>

                <p style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'var(--gold)',
                  marginBottom: '28px',
                  letterSpacing: '0.02em',
                }}>{exp.company}</p>

                <div className="rule-gold" style={{ marginBottom: '24px' }} />

                <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {exp.bullets.map((b, bi) => (
                    <li key={bi} style={{ display: 'flex', gap: '14px' }}>
                      <span style={{
                        marginTop: '8px',
                        width: '4px', height: '4px',
                        borderRadius: '50%',
                        flexShrink: 0,
                        background: 'var(--gold-dim)',
                      }} />
                      <span style={{
                        fontFamily: 'Manrope, sans-serif',
                        fontSize: '15px',
                        lineHeight: 1.85,
                        color: 'var(--text-dim)',
                      }}>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* ── Responsive override: stack on mobile ── */}
        <style jsx>{`
          @media (max-width: 680px) {
            .experience-card {
              grid-template-columns: 1fr !important;
            }
            .experience-left {
              border-right: none !important;
              border-bottom: 1px solid rgba(197,169,151,0.15) !important;
            }
          }
        `}</style>
      </div>
    </section>
  )
}

/* ─── SECTION: PERSONAL ─────────────────────────────────────────────── */
function SectionPersonal() {
  const artworks = Array.from({ length: 10 }, (_, i) => ({ src: `/artwork/art${i + 1}.jpg`, index: i + 1 }))
  const [lightboxImg, setLightboxImg] = useState<string | null>(null)
  const [personalPolaroidHovered, setPersonalPolaroidHovered] = useState(false)

  return (
    <section id="personal" className="section-full" style={{ padding: '20px 0 80px', position: 'relative' }}>
      <SectionLabel label="Personal" />
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>

        <div
          className="reveal"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.5fr',
            gap: '64px',
            alignItems: 'start',
            marginBottom: '72px',
          }}
        >
          {/* ── LEFT: heading + Secondary Monogram ── */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '36px' }}>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 700,
              fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
              lineHeight: 0.95,
              color: 'var(--text)',
              textAlign: 'center',
            }}>
              Beyond<br />
              <em style={{ fontStyle: 'italic', color: 'var(--gold)', fontWeight: 400 }}>the data.</em> 🤍
            </h2>

            {/* Smaller Monogram Crest */}
            <div
              onMouseEnter={() => setPersonalPolaroidHovered(true)}
              onMouseLeave={() => setPersonalPolaroidHovered(false)}
              style={{
                position: 'relative',
                padding: '12px 12px 40px 12px',
                background: '#FDFCF0',
                boxShadow: personalPolaroidHovered
                  ? '0 36px 72px -12px rgba(42, 27, 24, 0.22), 0 10px 20px -5px rgba(0,0,0,0.1)'
                  : '0 24px 56px -12px rgba(42, 27, 24, 0.18), 0 7px 14px -5px rgba(0,0,0,0.08)',
                borderRadius: '2px',
                transform: personalPolaroidHovered ? 'rotate(0deg) translateY(-4px)' : 'rotate(-0.8deg)',
                transition: 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.5s ease',
                maxWidth: '240px',
                width: '100%',
              }}
            >
              <div style={{
                position: 'relative',
                width: '100%',
                paddingBottom: '125%',
                overflow: 'hidden',
                border: '1px solid rgba(0,0,0,0.04)',
              }}>
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0, bottom: 0,
                  border: '1px solid rgba(139, 99, 72, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#FAF9F2',
                  margin: '10px'
                }}>
                  <div style={{
                    position: 'absolute',
                    inset: '5px',
                    border: '1px solid rgba(139, 99, 72, 0.12)',
                  }} />
                  <span style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 'clamp(3rem, 5vw, 4rem)',
                    fontWeight: 400,
                    background: 'linear-gradient(135deg, #8B6348 0%, #D4A373 50%, #6E4933 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0px 4px 12px rgba(139, 99, 72, 0.15))',
                    userSelect: 'none'
                  }}>
                    A
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT: bio paragraphs ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', paddingTop: '8px' }}>
            <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(14px, 1.5vw, 16px)', lineHeight: 1.95, fontWeight: 400, color: 'var(--text-dim)' }}>
              I truly believe that precision in thought creates so much elegance in action. Data is my favourite instrument, but curiosity is always my conductor. When I'm stepping away from SQL queries, Excel, and Power BI dashboards, you'll usually find me sketching graphite portraits, bringing the same thoughtful, unhurried attention to detail to my art as I do to a well-reasoned business analysis.
            </p>
            <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(14px, 1.5vw, 16px)', lineHeight: 1.95, fontWeight: 400, color: 'var(--text-dim)' }}>
              I'm an analytical thinker at heart, and I hold so much value in manners, intelligence, and classic elegance over whatever is currently trending. Whether it's in my personal style or my approach to problem-solving, I always gravitate toward the timeless and chic. I am also deeply resilient and disciplined, once I set my mind to a goal, I pour my whole heart into it and simply won't stop until I achieve it.
            </p>
            <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(14px, 1.5vw, 16px)', lineHeight: 1.95, fontWeight: 400, color: 'var(--text-dim)' }}>
              In my free time, I love unwinding with a good game of chess, there's something so satisfying about the strategy of it all. Ultimately, I believe the best skill anyone can bring to a room is the ability to articulate complex things clearly.
            </p>
          </div>
        </div>

        {/* Interests */}
        <div className="reveal" style={{ marginBottom: '64px' }}>
          <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 700, color: 'var(--text)', marginBottom: '24px', textAlign: 'center' }}>Interests & Pursuits</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '16px' }}>
            {INTERESTS.map((item, i) => (
              <div
                key={i}
                style={{ background: 'var(--bg)', padding: '24px 20px', borderRadius: '6px', border: '1px solid var(--border)', transition: 'all 0.4s' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-panel)'; e.currentTarget.style.borderColor = 'var(--gold)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg)'; e.currentTarget.style.borderColor = 'var(--border)' }}
              >
                <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--gold-dim)', marginBottom: '14px' }} />
                <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: '15px', lineHeight: 1.6, color: 'var(--text-dim)' }}>{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Artwork grid */}
        <div className="reveal">
          <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(1.4rem, 2.5vw, 2.2rem)', fontWeight: 700, color: 'var(--text)', marginBottom: '28px', textAlign: 'center' }}>Portraits & Fine Art Portfolio</h4>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
            gap: '16px',
          }}>
            {artworks.map(({ src, index }) => (
              <button
                key={index}
                onClick={() => setLightboxImg(src)}
                style={{
                  position: 'relative', aspectRatio: '3/4',
                  background: 'var(--bg-card)', overflow: 'hidden',
                  cursor: 'pointer', display: 'block',
                  borderRadius: '6px', border: '1px solid var(--border)', padding: 0,
                  transition: 'border-color 0.3s, transform 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)' }}
              >
                <Image
                  src={src}
                  alt={`Artwork ${index}`}
                  fill
                  style={{ objectFit: 'cover', transition: 'transform 0.6s ease' }}
                  onMouseEnter={e => ((e.target as HTMLElement).style.transform = 'scale(1.05)')}
                  onMouseLeave={e => ((e.target as HTMLElement).style.transform = 'scale(1)')}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Lightbox */}
        {lightboxImg && (
          <div
            style={{
              position: 'fixed', inset: 0, zIndex: 9999,
              background: 'rgba(42, 27, 24, 0.96)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '24px',
            }}
            onClick={() => setLightboxImg(null)}
          >
            <div
              style={{
                position: 'relative',
                maxWidth: '90vw', maxHeight: '85vh',
                width: '480px',
                boxShadow: '0 25px 60px rgba(0,0,0,0.65)',
                border: '2px solid #8B6348', borderRadius: '4px', overflow: 'hidden',
                aspectRatio: '3/4',
              }}
              onClick={e => e.stopPropagation()}
            >
              <Image src={lightboxImg} alt="Artwork expanded" fill style={{ objectFit: 'contain' }} />
              <button
                onClick={() => setLightboxImg(null)}
                style={{
                  position: 'absolute', top: '12px', right: '12px',
                  background: 'rgba(42,27,24,0.8)', border: '1px solid #8B6348',
                  padding: '6px 12px', color: '#EDE0D6',
                  fontFamily: 'JetBrains Mono, monospace', fontSize: '11px',
                  cursor: 'pointer', letterSpacing: '0.1em', borderRadius: '4px',
                }}
              >
                CLOSE
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/* ─── SECTION: CONTACT ──────────────────────────────────────────────── */
function SectionContact() {
  const links = [
    { label: 'Email', value: 'angelvbenit@gmail.com', href: 'https://mail.google.com/mail/?view=cm&to=angelvbenit@gmail.com', arrow: '→' },
    { label: 'LinkedIn', value: 'linkedin.com/in/angelvbenit', href: 'https://linkedin.com/in/angelvbenit/', arrow: '↗' },
    { label: 'Coding Portfolio', value: 'github.com/angelvbenit', href: 'https://github.com/angelvbenit', arrow: '↗' },
    { label: 'Writing Portfolio', value: 'medium.com/@angelvbenit', href: 'https://medium.com/@angelvbenit', arrow: '↗' },
  ]
 
  return (
    <section id="contact" className="section-full" style={{ padding: '20px 0 80px', position: 'relative' }}>
      <SectionLabel label="Contact" />
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
 
        {/* Responsive grid — stacks on mobile */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '56px',
          alignItems: 'start',
        }}>
          <div className="reveal">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700, fontSize: 'clamp(2.8rem, 7vw, 5.2rem)', lineHeight: 0.9, color: 'var(--text)', marginBottom: '28px' }}>
              Let&apos;s<br />connect<span style={{ color: 'var(--gold)' }}>.</span>
            </h2>
            <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: 'clamp(14px, 1.5vw, 16px)', lineHeight: 1.95, color: 'var(--text-dim)', maxWidth: '440px' }}>
              I am open to roles in Data Analytics, Business Analytics, and Consulting. If you are looking for an analyst who can transform complex data into strategic business decisions, I respond thoughtfully and promptly.
            </p>
          </div>
 
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {links.map((l, i) => (
              <a
                key={i}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '20px 28px', background: 'var(--bg)',
                  border: '1px solid var(--border)', borderRadius: '6px',
                  textDecoration: 'none', transition: 'all 0.4s ease', cursor: 'pointer',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-panel)'; e.currentTarget.style.borderColor = 'var(--gold)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg)'; e.currentTarget.style.borderColor = 'var(--border)' }}
              >
                <div>
                  <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '4px' }}>{l.label}</p>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, fontSize: 'clamp(1rem, 2vw, 1.4rem)', color: 'var(--text)' }}>{l.value}</p>
                </div>
                <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '18px', color: 'var(--gold-dim)', transition: 'color 0.3s' }}>{l.arrow}</span>
              </a>
            ))}
          </div>
        </div>
 
        {/* Footer */}
        <div style={{
          marginTop: '80px', paddingTop: '32px',
          borderTop: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px',
        }}>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: '2.2rem', color: 'var(--gold-dim)' }}>
            Angel Benit Veronica J.
          </span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold-dim)', opacity: 0.4 }}>
            © {new Date().getFullYear()} 
          </span>
        </div>
      </div>
    </section>
  )
}
 
/* ─── ROOT ──────────────────────────────────────────────────────────── */
export default function Home() {
  const active = useActiveSection()
  const progress = useScrollProgress()
  useReveal()
 
  return (
    <main style={{ background: 'var(--bg)', position: 'relative' }} className="luxury-grain-root">
 
      {/* Background paper texture — place /public/paper-bg.jpg for real paper feel */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0,
        backgroundImage: "url('/paper-bg.jpg')",
        backgroundSize: 'cover', backgroundPosition: 'center',
        opacity: 0.85, pointerEvents: 'none',
      }} />
 
      {/* Aurora blobs */}
      <div className="aurora-blob blush-orb" />
      <div className="aurora-blob terracotta-orb" />
      <div className="aurora-blob champagne-orb" />
 
      {/* Laser underline + mobile nav CSS */}
      <style jsx global>{`
        .laser-underline {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          height: 1.5px;
          width: 0;
          background: linear-gradient(90deg, transparent, #FFE8D6 15%, #A07050 50%, #FFE8D6 85%, transparent);
          box-shadow: 0 0 12px #A07050, 0 0 24px rgba(160,112,80,0.5);
          transition: width 0.45s cubic-bezier(0.23, 1, 0.32, 1);
        }
        .nav-li:hover .laser-underline,
        .laser-underline.active {
          width: 100%;
        }
 
        /* ── Mobile responsive patches ───────────────────────── */
 
        /* About section: single column on small screens */
        @media (max-width: 640px) {
          #about > div > div {
            grid-template-columns: 1fr !important;
          }
          /* Polaroid fills more width on mobile */
          #about .polaroid-wrapper {
            max-width: 260px !important;
          }
        }
 
        /* Experience: single column on small screens */
        @media (max-width: 640px) {
          .experience-grid {
            grid-template-columns: 1fr !important;
          }
        }
 
        /* Personal bio: single column on small screens */
        @media (max-width: 640px) {
          .personal-bio-grid {
            grid-template-columns: 1fr !important;
          }
        }
 
        /* Artwork: 2 columns on mobile instead of 4 */
        @media (max-width: 640px) {
          .artwork-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
 
        /* Section label: allow wrapping on very small screens */
        @media (max-width: 380px) {
          .section-label-text {
            white-space: normal !important;
            font-size: clamp(1.4rem, 7vw, 2.4rem) !important;
          }
        }
 
        /* Contact grid: single column on mobile */
        @media (max-width: 640px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
 
        /* General padding reduction on mobile */
        @media (max-width: 640px) {
          .section-full {
            padding-left: 0 !important;
            padding-right: 0 !important;
          }
        }
      `}</style>
 
      <ProgressBar progress={progress} />
      <Nav active={active} />
      <ProgressIndicator active={active} />
 
      <SectionAbout />
      <SectionEducation />
      <SectionProjects />
      <SectionExperience />
      <SectionPersonal />
      <SectionContact />
    </main>
  )
}
