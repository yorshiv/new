import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import ContactForm from '@/components/ContactForm'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'JUSTDOWOW — Your Brand Deserves More Than Just Marketing' },
      { name: 'description', content: 'Premium digital marketing agency. We create strategies, content, and campaigns that turn attention into growth. SEO, Google Ads, Social Media, Branding.' },
      { property: 'og:title', content: 'JUSTDOWOW — Your Brand Deserves More Than Just Marketing' },
      { property: 'og:description', content: 'Premium digital marketing agency. We create strategies, content, and campaigns that turn attention into growth. SEO, Google Ads, Social Media, Branding.' },
      { property: 'og:url', content: 'https://justdowow.com/' },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: 'https://justdowow.com/logo.png' },
      { property: 'og:image:alt', content: 'JUSTDOWOW — Premium Digital Marketing Agency in Delhi NCR' },
      { name: 'twitter:title', content: 'JUSTDOWOW — Your Brand Deserves More Than Just Marketing' },
      { name: 'twitter:description', content: 'Premium digital marketing agency. We create strategies, content, and campaigns that turn attention into growth. SEO, Google Ads, Social Media, Branding.' },
    ],
    links: [
      { rel: 'canonical', href: 'https://justdowow.com/' },
    ],
  }),
  component: HomePage,
})

const services = [
  {
    icon: '📱',
    title: 'Social Media Marketing',
    desc: 'Strategic content that builds communities, drives engagement, and converts followers into loyal customers.',
    color: '#2563EB',
  },
  {
    icon: '🎯',
    title: 'Meta & Google Ads',
    desc: 'Precision-targeted paid campaigns that maximize ROI and scale your customer acquisition efficiently.',
    color: '#7C3AED',
  },
  {
    icon: '💻',
    title: 'Website Development',
    desc: 'High-performance, conversion-optimized websites that work as your 24/7 sales machine.',
    color: '#06B6D4',
  },
  {
    icon: '✨',
    title: 'Branding & Creative Design',
    desc: 'Visual identities and brand systems that command attention, build trust, and create lasting impressions.',
    color: '#2563EB',
  },
  {
    icon: '🎬',
    title: 'Video Editing & Content Creation',
    desc: 'Cinematic video content and social creatives that stop the scroll and tell your brand story.',
    color: '#7C3AED',
  },
  {
    icon: '📈',
    title: 'SEO & Growth Strategy',
    desc: 'Data-driven SEO and growth strategies that compound your organic traffic and authority over time.',
    color: '#06B6D4',
  },
]

const stats = [
  { value: 500, suffix: '+', label: 'Campaigns Launched' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 10, suffix: 'X', label: 'Average ROI' },
  { value: 200, suffix: '+', label: 'Brands Grown' },
]

const portfolio = [
  { title: 'E-Commerce Brand Growth', category: 'SEO + Ads', gradient: 'linear-gradient(135deg, #2563EB, #7C3AED)' },
  { title: 'Social Media Rebranding', category: 'Social Media', gradient: 'linear-gradient(135deg, #7C3AED, #06B6D4)' },
  { title: 'SaaS Lead Generation', category: 'PPC + SEO', gradient: 'linear-gradient(135deg, #06B6D4, #2563EB)' },
  { title: 'Restaurant Chain Campaign', category: 'Meta Ads', gradient: 'linear-gradient(135deg, #2563EB, #06B6D4)' },
  { title: 'Fashion Brand Launch', category: 'Branding + Content', gradient: 'linear-gradient(135deg, #7C3AED, #2563EB)' },
  { title: 'Real Estate Digital Push', category: 'Google Ads + SEO', gradient: 'linear-gradient(135deg, #06B6D4, #7C3AED)' },
]

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'CEO, TechVentures India',
    text: 'JUSTDOWOW completely transformed our digital presence. Our organic traffic increased by 340% in just 6 months. Absolutely phenomenal team!',
    stars: 5,
  },
  {
    name: 'Priya Malhotra',
    role: 'Founder, StyleHouse Delhi',
    text: 'The Meta Ads campaign they ran for us generated 5X return on ad spend. The creative quality and targeting precision is unmatched.',
    stars: 5,
  },
  {
    name: 'Vikram Singh',
    role: 'Director, NoidaTech Solutions',
    text: 'From branding to SEO to content — JUSTDOWOW handles everything with a level of professionalism and creativity that truly sets them apart.',
    stars: 5,
  },
  {
    name: 'Anita Kapoor',
    role: 'CMO, GrowthBridge',
    text: 'Within 3 months of partnering with JUSTDOWOW, we were ranking #1 for our key terms and our inbound leads doubled. Best investment ever.',
    stars: 5,
  },
]

const whyPoints = [
  { icon: '🧠', title: 'Creative-First Mindset', desc: 'Every strategy starts with creativity, not templates. We think differently to make your brand stand out.' },
  { icon: '📊', title: 'Performance-Focused', desc: 'Every campaign is tracked, measured, and optimized for maximum performance and ROI.' },
  { icon: '⚡', title: 'Fast Communication', desc: 'Dedicated account managers with 24-hour response times. Your success is always our priority.' },
  { icon: '🎯', title: 'Result-Oriented', desc: 'We define clear KPIs and hold ourselves accountable to delivering measurable results.' },
  { icon: '🚀', title: 'Modern Growth Strategies', desc: 'Using the latest marketing technologies, AI tools, and data insights to outperform competitors.' },
  { icon: '💰', title: 'ROI-Driven Systems', desc: 'Every rupee spent is tracked. We build marketing systems that compound and scale.' },
]

function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function useCounter(target: number, isVisible: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!isVisible) return
    let start = 0
    const duration = 2000
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [isVisible, target])
  return count
}

function StatCard({ value, suffix, label, isVisible }: { value: number; suffix: string; label: string; isVisible: boolean }) {
  const count = useCounter(value, isVisible)
  return (
    <div className="text-center">
      <div className="gradient-text text-5xl md:text-6xl font-black mb-2">
        {count}{suffix}
      </div>
      <div className="text-slate-400 text-sm font-medium">{label}</div>
    </div>
  )
}

function Particles() {
  const colors = ['#2563EB', '#7C3AED', '#06B6D4', '#60a5fa']
  return (
    <div className="particles-container">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            background: colors[i % colors.length],
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
            animationDuration: `${Math.random() * 15 + 10}s`,
            animationDelay: `${Math.random() * 10}s`,
            opacity: Math.random() * 0.6 + 0.2,
          }}
        />
      ))}
    </div>
  )
}

function TestimonialSlider() {
  const [current, setCurrent] = useState(0)
  const total = testimonials.length

  const prev = () => setCurrent((c) => (c - 1 + total) % total)
  const next = () => setCurrent((c) => (c + 1) % total)

  useEffect(() => {
    const t = setInterval(next, 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className="testimonial-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {testimonials.map((t, i) => (
            <div key={i} className="min-w-full px-4">
              <div className="glass-card p-8 md:p-10 max-w-2xl mx-auto text-center">
                <div className="flex justify-center mb-4">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <span key={j} className="star text-xl">★</span>
                  ))}
                </div>
                <p className="text-slate-300 text-lg leading-relaxed mb-6 italic">"{t.text}"</p>
                <div>
                  <div className="text-white font-bold">{t.name}</div>
                  <div className="text-slate-400 text-sm">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-center gap-3 mt-8">
        <button onClick={prev} className="w-10 h-10 rounded-full border border-slate-600 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-all bg-transparent cursor-pointer">
          ←
        </button>
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="w-2.5 h-2.5 rounded-full border-none cursor-pointer transition-all"
            style={{ background: i === current ? '#2563EB' : 'rgba(255,255,255,0.2)' }}
          />
        ))}
        <button onClick={next} className="w-10 h-10 rounded-full border border-slate-600 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-all bg-transparent cursor-pointer">
          →
        </button>
      </div>
    </div>
  )
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq-item ${open ? 'open' : ''}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 bg-transparent border-none cursor-pointer text-left"
      >
        <span className="text-white font-semibold text-sm md:text-base pr-4">{q}</span>
        <span className="text-blue-400 shrink-0 transition-transform" style={{ transform: open ? 'rotate(45deg)' : 'none' }}>+</span>
      </button>
      <div className="faq-answer">
        <div className="px-5 pb-5 text-slate-400 text-sm leading-relaxed">{a}</div>
      </div>
    </div>
  )
}

function HomePage() {
  useScrollAnimation()
  const statsRef = useRef<HTMLDivElement>(null)
  const [statsVisible, setStatsVisible] = useState(false)

  useEffect(() => {
    if (!statsRef.current) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setStatsVisible(true)
    }, { threshold: 0.3 })
    obs.observe(statsRef.current)
    return () => obs.disconnect()
  }, [])

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://justdowow.com/#organization',
    name: 'JUSTDOWOW Digital Marketing Agency',
    url: 'https://justdowow.com',
    logo: 'https://justdowow.com/logo.png',
    image: 'https://justdowow.com/logo.png',
    description: 'JUSTDOWOW is a premium digital marketing agency in Delhi NCR specializing in SEO, Google Ads, Social Media Marketing, Branding & Performance Marketing.',
    telephone: '+919990066953',
    email: 'justdowowinfo@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Noida',
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'IN',
    },
    areaServed: ['Delhi', 'Noida', 'Tronica City', 'Delhi NCR', 'India'],
    sameAs: ['https://www.instagram.com/justdowow/'],
    priceRange: '₹₹',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '18:00',
    },
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://justdowow.com/#website',
    name: 'JUSTDOWOW Digital Marketing Agency',
    url: 'https://justdowow.com',
    publisher: { '@id': 'https://justdowow.com/#organization' },
  }

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      {/* ===== HERO ===== */}
      <section className="hero-bg relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <Particles />

        {/* Gradient orbs */}
        <div className="gradient-orb float-1" style={{
          width: '600px', height: '600px', top: '-200px', left: '-200px',
          background: 'radial-gradient(circle, rgba(37,99,235,0.2), transparent 70%)',
        }} />
        <div className="gradient-orb float-2" style={{
          width: '500px', height: '500px', bottom: '-200px', right: '-200px',
          background: 'radial-gradient(circle, rgba(124,58,237,0.2), transparent 70%)',
        }} />
        <div className="gradient-orb float-3" style={{
          width: '400px', height: '400px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(6,182,212,0.1), transparent 70%)',
        }} />

        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <div className="section-tag mb-8 mx-auto w-fit animate-on-scroll">
            ✦ Premium Digital Marketing Agency
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 animate-on-scroll" style={{ lineHeight: 1.05 }}>
            Your Brand Deserves{' '}
            <span className="gradient-text">More Than Just</span>{' '}
            Marketing.
          </h1>

          <p className="text-slate-300 text-xl md:text-2xl max-w-3xl mx-auto mb-10 leading-relaxed animate-on-scroll">
            We create strategies, content, and campaigns that turn attention into growth.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-on-scroll">
            <a href="/#contact" className="glow-btn text-base">
              <span>Start Growing →</span>
            </a>
            <a href="/#portfolio" className="glow-btn-outline text-base">
              View Our Work
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-on-scroll">
            {[['500+', 'Campaigns'], ['₹10Cr+', 'Ad Spend Managed'], ['200+', 'Happy Clients'], ['10X', 'Avg. ROI']].map(([v, l]) => (
              <div key={l} className="text-center">
                <div className="text-3xl md:text-4xl font-black gradient-text-static">{v}</div>
                <div className="text-slate-400 text-xs mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator">
          <div className="scroll-mouse">
            <div className="scroll-dot" />
          </div>
          <span className="text-slate-500 text-xs">Scroll</span>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="py-24 section-bg-1">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 animate-on-scroll">
            <div className="section-tag mb-6 mx-auto w-fit">What We Do</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Full-Stack Digital <span className="gradient-text">Marketing Services</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              From strategy to execution, we deliver end-to-end marketing solutions that drive real, measurable growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div key={i} className="glass-card p-8 animate-on-scroll" style={{ animationDelay: `${i * 0.1}s` }}>
                <div
                  className="service-icon-wrap"
                  style={{ background: `${s.color}20`, border: `1px solid ${s.color}40` }}
                >
                  <span className="text-2xl">{s.icon}</span>
                </div>
                <h3 className="text-white font-bold text-lg mb-3">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                <div className="mt-4 flex items-center gap-2 text-blue-400 text-sm font-medium hover:text-cyan-400 transition-colors cursor-pointer">
                  Learn more →
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GROWTH SHOWCASE ===== */}
      <section className="py-24 section-bg-2 relative overflow-hidden">
        <div className="gradient-orb" style={{
          width: '400px', height: '400px', top: '50%', right: '-200px', transform: 'translateY(-50%)',
          background: 'radial-gradient(circle, rgba(37,99,235,0.15), transparent 70%)',
        }} />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 animate-on-scroll">
            <div className="section-tag mb-6 mx-auto w-fit">Results That Speak</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Real Growth. <span className="gradient-text">Real Numbers.</span>
            </h2>
          </div>

          {/* Stats */}
          <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 animate-on-scroll">
            {stats.map((s, i) => (
              <StatCard key={i} value={s.value} suffix={s.suffix} label={s.label} isVisible={statsVisible} />
            ))}
          </div>

          {/* Performance metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-8 animate-on-scroll">
              <h3 className="text-white font-bold text-lg mb-6">Campaign Performance</h3>
              {[
                { label: 'SEO Rankings Improved', val: 95 },
                { label: 'Conversion Rate Increase', val: 78 },
                { label: 'Social Media Engagement', val: 88 },
                { label: 'Ad ROI Achieved', val: 92 },
              ].map(m => (
                <div key={m.label} className="mb-4">
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-300">{m.label}</span>
                    <span className="text-blue-400 font-bold">{m.val}%</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="stat-bar-fill h-full"
                      style={{ width: statsVisible ? `${m.val}%` : '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-card p-8 animate-on-scroll">
              <h3 className="text-white font-bold text-lg mb-6">Growth Metrics Dashboard</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Organic Traffic', value: '+340%', color: '#2563EB' },
                  { label: 'Lead Generation', value: '+220%', color: '#7C3AED' },
                  { label: 'Brand Mentions', value: '+180%', color: '#06B6D4' },
                  { label: 'Revenue Growth', value: '+290%', color: '#2563EB' },
                ].map(m => (
                  <div key={m.label} className="p-4 rounded-xl text-center" style={{ background: `${m.color}15`, border: `1px solid ${m.color}30` }}>
                    <div className="text-2xl font-black mb-1" style={{ color: m.color }}>{m.value}</div>
                    <div className="text-slate-400 text-xs">{m.label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 rounded-xl" style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)' }}>
                <div className="text-blue-400 text-xs font-medium mb-1">Average Client Success Story</div>
                <div className="text-white text-sm">From 0 to 10,000+ monthly visitors in 90 days with combined SEO + Ads strategy.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PORTFOLIO ===== */}
      <section id="portfolio" className="py-24 section-bg-1">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 animate-on-scroll">
            <div className="section-tag mb-6 mx-auto w-fit">Our Work</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Projects That <span className="gradient-text">Made Headlines</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              A glimpse into campaigns, brands, and digital experiences we've built.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((p, i) => (
              <div key={i} className="portfolio-item animate-on-scroll" style={{ height: '280px', animationDelay: `${i * 0.1}s` }}>
                <div style={{ background: p.gradient, width: '100%', height: '100%', display: 'flex', alignItems: 'flex-end', padding: '24px', boxSizing: 'border-box' }}>
                  <div>
                    <div className="text-white/60 text-xs font-medium mb-1 uppercase tracking-wider">{p.category}</div>
                    <div className="text-white font-bold text-lg">{p.title}</div>
                  </div>
                </div>
                <div className="portfolio-overlay">
                  <div className="text-center text-white p-6">
                    <div className="text-xs font-medium mb-2 opacity-80 uppercase tracking-wider">{p.category}</div>
                    <div className="text-xl font-bold mb-4">{p.title}</div>
                    <a href="/#contact" className="inline-block border border-white/60 rounded-lg px-5 py-2 text-sm hover:bg-white hover:text-blue-700 transition-all no-underline font-medium">
                      View Case Study
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 animate-on-scroll">
            <a href="/#contact" className="glow-btn-outline">View All Projects</a>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section id="testimonials" className="py-24 section-bg-2">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16 animate-on-scroll">
            <div className="section-tag mb-6 mx-auto w-fit">Client Love</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Words From <span className="gradient-text">Our Clients</span>
            </h2>
          </div>
          <div className="animate-on-scroll">
            <TestimonialSlider />
          </div>
        </div>
      </section>

      {/* ===== WHY JUSTDOWOW ===== */}
      <section className="py-24 section-bg-1">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 animate-on-scroll">
            <div className="section-tag mb-6 mx-auto w-fit">Why Choose Us</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Why <span className="gradient-text">JUSTDOWOW</span>?
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We're not just another agency. We're your growth partners — obsessed with results and committed to your success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyPoints.map((w, i) => (
              <div key={i} className="glass-card p-7 animate-on-scroll" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-3xl mb-4">{w.icon}</div>
                <h3 className="text-white font-bold text-base mb-2">{w.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{w.desc}</p>
              </div>
            ))}
          </div>

          {/* Trust badges */}
          <div className="mt-16 glass-card p-8 animate-on-scroll">
            <div className="flex flex-wrap justify-center items-center gap-10">
              {['Google Partner', 'Meta Business Partner', 'ISO Certified', '5★ Rated Agency', 'Award Winning'].map(b => (
                <div key={b} className="flex items-center gap-2 text-slate-300 text-sm font-medium">
                  <span className="text-yellow-400">★</span>
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="py-24 section-bg-2 relative overflow-hidden">
        <div className="gradient-orb" style={{
          width: '600px', height: '600px', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(124,58,237,0.2), transparent 60%)',
        }} />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16 animate-on-scroll">
            <div className="section-tag mb-6 mx-auto w-fit">Ready To Grow?</div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-4">
              Ready To Grow <span className="gradient-text">Without Limits?</span>
            </h2>
            <p className="text-slate-300 text-xl max-w-2xl mx-auto">
              Let's build your brand's future together. Get a free strategy consultation today.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Contact form */}
            <div id="contact" className="animate-on-scroll">
              <ContactForm />
            </div>

            {/* Contact info */}
            <div className="animate-on-scroll space-y-6">
              <div className="glass-card p-6">
                <h3 className="text-white font-bold text-lg mb-4">Connect Directly</h3>
                <div className="space-y-4">
                  <a href="https://wa.me/919990066953" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl transition-all hover:scale-105 no-underline"
                    style={{ background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.2)' }}>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#25D366' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.139.567 4.143 1.543 5.876L.057 23.929l6.253-1.469A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.69-.5-5.24-1.374l-.376-.21-3.866.908.977-3.773-.232-.39A10 10 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
                      </svg>
                    </div>
                    <div>
                      <div className="text-green-400 font-bold text-sm">Chat on WhatsApp</div>
                      <div className="text-slate-300 text-xs">+91 9990066953 — Get instant reply</div>
                    </div>
                  </a>

                  <a href="https://www.instagram.com/justdowow/" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl transition-all hover:scale-105 no-underline"
                    style={{ background: 'rgba(131,58,180,0.1)', border: '1px solid rgba(131,58,180,0.2)' }}>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                      </svg>
                    </div>
                    <div>
                      <div className="text-pink-400 font-bold text-sm">Follow on Instagram</div>
                      <div className="text-slate-300 text-xs">@justdowow — See our work daily</div>
                    </div>
                  </a>

                  <a href="mailto:justdowowinfo@gmail.com"
                    className="flex items-center gap-4 p-4 rounded-xl transition-all hover:scale-105 no-underline"
                    style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)' }}>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                    </div>
                    <div>
                      <div className="text-blue-400 font-bold text-sm">Email Us</div>
                      <div className="text-slate-300 text-xs">justdowowinfo@gmail.com</div>
                    </div>
                  </a>
                </div>
              </div>

              <div className="glass-card p-6">
                <h3 className="text-white font-bold text-base mb-3">🎁 Free SEO Audit Offer</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Get a comprehensive SEO audit for your website absolutely free. We'll identify growth opportunities and show you exactly how to outrank your competitors.
                </p>
                <a href="https://wa.me/919990066953" target="_blank" rel="noopener noreferrer"
                  className="glow-btn mt-4 text-sm py-3 no-underline w-full justify-center">
                  <span>Claim Free SEO Audit →</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SEO INTERNAL LINKS SECTION ===== */}
      <section className="py-16" style={{ background: '#020510' }}>
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-slate-400 text-sm font-medium text-center mb-8 uppercase tracking-wider">Explore Our Services By Location</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: 'Digital Marketing Agency in Noida', href: '/digital-marketing-agency-noida' },
              { label: 'Digital Marketing Agency in Delhi', href: '/digital-marketing-agency-delhi' },
              { label: 'Digital Marketing Agency in Tronica City', href: '/digital-marketing-agency-tronica-city' },
              { label: 'Justdowow Digital Marketing Agency', href: '/digital-marketing-agency-justdowow' },
            ].map(l => (
              <a key={l.href} href={l.href}
                className="text-sm px-4 py-2 rounded-full border border-slate-700 text-slate-400 hover:text-blue-400 hover:border-blue-500 transition-all no-underline">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
