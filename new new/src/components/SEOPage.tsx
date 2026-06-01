import { useState } from 'react'
import ContactForm from './ContactForm'
import { Link } from '@tanstack/react-router'

interface SEOPageProps {
  city: string
  headline: string
  subheadline: string
  ctaBanner: string
  keywords: string[]
  services: string[]
  schemaCity?: string
}

const industries = [
  'E-Commerce', 'Real Estate', 'Healthcare', 'Education', 'Restaurant & Food',
  'Fashion & Lifestyle', 'Technology & SaaS', 'Finance & Banking', 'Travel & Tourism', 'Manufacturing',
]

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

export default function SEOPage({ city, headline, subheadline, ctaBanner, keywords, services, schemaCity }: SEOPageProps) {
  const faqs = [
    {
      q: `What services does JUSTDOWOW offer in ${city}?`,
      a: `JUSTDOWOW provides comprehensive digital marketing services in ${city} including SEO, Google Ads (PPC), Social Media Marketing, Meta Ads, Branding & Creative Design, Video Content Creation, Website Development, Lead Generation, and Performance Marketing.`,
    },
    {
      q: `How much does digital marketing cost in ${city}?`,
      a: `Our digital marketing packages for ${city} businesses start from ₹15,000/month. The cost depends on your goals, industry competitiveness, and the services required. We offer flexible packages designed to maximize your ROI.`,
    },
    {
      q: `How long does it take to see SEO results in ${city}?`,
      a: `Typically, you'll start seeing measurable improvements in SEO rankings within 3–6 months. For paid advertising campaigns in ${city}, results are visible within days. We provide monthly reports to track progress.`,
    },
    {
      q: `Why should I choose JUSTDOWOW over other agencies in ${city}?`,
      a: `JUSTDOWOW combines creativity with data-driven strategy. We have a proven track record of delivering 10X ROI for businesses in ${city}. Our team uses the latest marketing technologies and maintains complete transparency with monthly reporting.`,
    },
    {
      q: `Do you provide local SEO services for ${city} businesses?`,
      a: `Yes! We specialize in local SEO for ${city} businesses. This includes Google My Business optimization, local keyword targeting, citation building, and local link acquisition to help you dominate local search results.`,
    },
  ]

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `https://justdowow.com/#localbusiness-${(schemaCity || city).toLowerCase().replace(/\s+/g, '-')}`,
    name: 'JUSTDOWOW Digital Marketing Agency',
    description: `Best digital marketing agency in ${city} offering SEO, Google Ads, Social Media Marketing, and comprehensive digital growth services.`,
    url: 'https://justdowow.com',
    telephone: '+919990066953',
    email: 'justdowowinfo@gmail.com',
    image: 'https://justdowow.com/logo.png',
    logo: 'https://justdowow.com/logo.png',
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, Credit Card, UPI, Bank Transfer',
    address: {
      '@type': 'PostalAddress',
      addressLocality: schemaCity || city,
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'IN',
    },
    areaServed: [city, 'Delhi NCR', 'India'],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '18:00',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5',
      reviewCount: '200',
      bestRating: '5',
      worstRating: '1',
    },
    sameAs: ['https://www.instagram.com/justdowow/'],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <div>
      {/* Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ===== HERO ===== */}
      <section className="hero-bg relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
        <div className="gradient-orb float-1" style={{
          width: '500px', height: '500px', top: '-150px', left: '-150px',
          background: 'radial-gradient(circle, rgba(37,99,235,0.2), transparent 70%)',
        }} />
        <div className="gradient-orb float-2" style={{
          width: '400px', height: '400px', bottom: '-100px', right: '-100px',
          background: 'radial-gradient(circle, rgba(124,58,237,0.2), transparent 70%)',
        }} />

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <div className="section-tag mb-6 mx-auto w-fit">
            📍 {city}
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 text-white" style={{ lineHeight: 1.1 }}>
            {headline}
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            {subheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="glow-btn text-base">
              <span>Get Free Consultation →</span>
            </a>
            <a href="#contact" className="glow-btn-outline text-base">
              Request Proposal
            </a>
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <div style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)', padding: '20px' }} className="text-center">
        <p className="text-white font-bold text-base md:text-lg">
          🎁 {ctaBanner} —{' '}
          <a href="#contact" className="underline hover:no-underline text-white">Claim Free Audit Now →</a>
        </p>
      </div>

      {/* ===== ABOUT ===== */}
      <section className="py-20 section-bg-1">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-on-scroll">
              <div className="section-tag mb-6">About JUSTDOWOW in {city}</div>
              <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
                {city}'s Most <span className="gradient-text">Result-Driven</span> Digital Marketing Agency
              </h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                JUSTDOWOW is a premium digital marketing agency serving businesses in {city} and across Delhi NCR. We specialize in building data-driven marketing systems that generate real, measurable growth — not vanity metrics.
              </p>
              <p className="text-slate-400 leading-relaxed mb-6">
                Whether you're a startup looking to establish your brand or an established business ready to scale, our team of marketing experts, creatives, and data analysts work together to deliver exceptional results.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[['200+', 'Clients'], ['10X', 'Avg. ROI'], ['5★', 'Rating']].map(([v, l]) => (
                  <div key={l} className="glass-card p-4 text-center">
                    <div className="gradient-text-static text-2xl font-black">{v}</div>
                    <div className="text-slate-400 text-xs mt-1">{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="animate-on-scroll">
              <div className="glass-card p-8">
                <h3 className="text-white font-bold text-lg mb-6">Quick Contact</h3>
                <div className="space-y-4">
                  <a href="https://wa.me/919990066953" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-xl hover:scale-105 transition-all no-underline"
                    style={{ background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.2)' }}>
                    <span className="text-2xl">💬</span>
                    <div>
                      <div className="text-green-400 font-bold text-sm">WhatsApp: +91 9990066953</div>
                      <div className="text-slate-400 text-xs">Get instant response</div>
                    </div>
                  </a>
                  <a href="mailto:justdowowinfo@gmail.com"
                    className="flex items-center gap-3 p-4 rounded-xl hover:scale-105 transition-all no-underline"
                    style={{ background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)' }}>
                    <span className="text-2xl">📧</span>
                    <div>
                      <div className="text-blue-400 font-bold text-sm">justdowowinfo@gmail.com</div>
                      <div className="text-slate-400 text-xs">24-hour response time</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="py-20 section-bg-2">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 animate-on-scroll">
            <div className="section-tag mb-6 mx-auto w-fit">Our Services in {city}</div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Digital Marketing Services for <span className="gradient-text">{city} Businesses</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <div key={i} className="glass-card p-6 animate-on-scroll flex items-start gap-4" style={{ animationDelay: `${i * 0.07}s` }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}>
                  <span className="text-white text-sm font-bold">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm">{s}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-20 section-bg-1">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 animate-on-scroll">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Why Choose <span className="gradient-text">JUSTDOWOW in {city}</span>?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { icon: '🎯', title: 'Local Market Expertise', desc: `Deep understanding of ${city}'s market dynamics, audience behavior, and competitive landscape.` },
              { icon: '📊', title: 'Data-Driven Decisions', desc: 'Every campaign is backed by analytics, A/B testing, and continuous performance optimization.' },
              { icon: '⚡', title: 'Fast Execution', desc: 'Campaigns go live within 48 hours. We move at the speed of business.' },
              { icon: '💰', title: 'Transparent Pricing', desc: 'No hidden fees. Clear deliverables. Monthly reports with full campaign transparency.' },
              { icon: '🏆', title: 'Proven Track Record', desc: `Multiple businesses in ${city} have achieved 10X ROI with our campaigns.` },
              { icon: '🤝', title: 'Dedicated Account Manager', desc: 'A dedicated marketing expert assigned to your account for personalized attention.' },
            ].map((w, i) => (
              <div key={i} className="glass-card p-6 animate-on-scroll flex gap-4" style={{ animationDelay: `${i * 0.1}s` }}>
                <span className="text-2xl shrink-0">{w.icon}</span>
                <div>
                  <h3 className="text-white font-bold text-base mb-1">{w.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== INDUSTRIES ===== */}
      <section className="py-20 section-bg-2">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 animate-on-scroll">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Industries We Serve in <span className="gradient-text">{city}</span>
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {industries.map(ind => (
              <div key={ind} className="glass-card px-5 py-3 text-slate-300 text-sm font-medium hover:text-white hover:border-blue-500 transition-all cursor-default">
                {ind}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 section-bg-1">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12 animate-on-scroll">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              What Our <span className="gradient-text">{city} Clients Say</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { name: 'Amit Kumar', role: `Business Owner, ${city}`, text: `JUSTDOWOW increased our online leads by 400% in just 4 months. Their local SEO expertise for ${city} market is unmatched.`, stars: 5 },
              { name: 'Neha Gupta', role: `E-commerce Founder, ${city}`, text: `The Meta Ads campaign they ran for our business in ${city} generated incredible results. ROI exceeded our expectations by 3X.`, stars: 5 },
            ].map((t, i) => (
              <div key={i} className="glass-card p-7 animate-on-scroll">
                <div className="flex mb-3">
                  {Array.from({ length: t.stars }).map((_, j) => <span key={j} className="star">★</span>)}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                <div className="text-white font-bold text-sm">{t.name}</div>
                <div className="text-slate-400 text-xs">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-20 section-bg-2">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12 animate-on-scroll">
            <h2 className="text-3xl font-black text-white mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </div>
          <div className="space-y-3 animate-on-scroll">
            {faqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} />)}
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="py-20 section-bg-1 relative overflow-hidden">
        <div className="gradient-orb" style={{
          width: '500px', height: '500px', top: '50%', right: '-200px', transform: 'translateY(-50%)',
          background: 'radial-gradient(circle, rgba(124,58,237,0.15), transparent 70%)',
        }} />
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="text-center mb-12 animate-on-scroll">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Get Free Consultation for <span className="gradient-text">{city}</span>
            </h2>
            <p className="text-slate-400">Fill out the form below and our {city} marketing expert will contact you within 24 hours.</p>
          </div>
          <div className="animate-on-scroll">
            <ContactForm
              formName="contact"
              title={`Start Growing in ${city}`}
              subtitle={`Our ${city} digital marketing experts will create a custom strategy for your business.`}
            />
          </div>
        </div>
      </section>

      {/* ===== INTERNAL LINKS ===== */}
      <section className="py-12" style={{ background: '#020510' }}>
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-slate-400 text-sm text-center mb-6 uppercase tracking-wider">Explore More</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: 'Digital Marketing Agency in Noida', href: '/digital-marketing-agency-noida' },
              { label: 'Digital Marketing Agency in Delhi', href: '/digital-marketing-agency-delhi' },
              { label: 'Digital Marketing Agency in Tronica City', href: '/digital-marketing-agency-tronica-city' },
              { label: 'Justdowow Digital Marketing', href: '/digital-marketing-agency-justdowow' },
              { label: 'Homepage', href: '/' },
            ].filter(l => !l.href.includes(city.toLowerCase().replace(' ', '-'))).map(l => (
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
