import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import SEOPage from '@/components/SEOPage'

export const Route = createFileRoute('/digital-marketing-agency-justdowow')({
  head: () => ({
    meta: [
      { title: 'Justdowow Digital Marketing Agency | SEO, PPC, Social Media & Growth' },
      { name: 'description', content: 'JUSTDOWOW Digital Marketing Agency — Premier SEO, Google Ads, Social Media Marketing, Branding & Performance Marketing services. Get free consultation and grow your business online!' },
      { name: 'keywords', content: 'Justdowow Digital Marketing Agency, Digital Marketing Agency Justdowow, SEO Agency Justdowow, Google Ads Justdowow, Social Media Marketing Justdowow, Performance Marketing Justdowow' },
      { property: 'og:title', content: 'Justdowow Digital Marketing Agency | Premium Growth Marketing' },
      { property: 'og:description', content: 'Boost your business with result-driven SEO, social media marketing, Google Ads, branding, and performance marketing services from JUSTDOWOW.' },
      { property: 'og:url', content: 'https://justdowow.com/digital-marketing-agency-justdowow' },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: 'https://justdowow.com/logo.png' },
      { property: 'og:image:alt', content: 'JUSTDOWOW — Premier Digital Marketing Agency' },
      { name: 'twitter:title', content: 'Justdowow Digital Marketing Agency | Premium Growth Marketing' },
      { name: 'twitter:description', content: 'Boost your business with result-driven SEO, social media marketing, Google Ads, branding, and performance marketing services from JUSTDOWOW.' },
    ],
    links: [
      { rel: 'canonical', href: 'https://justdowow.com/digital-marketing-agency-justdowow' },
    ],
  }),
  component: JustdowowPage,
})

function JustdowowPage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <SEOPage
      city="Justdowow"
      schemaCity="Delhi NCR"
      headline="Best Digital Marketing Agency — Justdowow for SEO, PPC & Online Growth"
      subheadline="Boost your business with result-driven SEO, social media marketing, Google Ads, branding, and performance marketing services from JUSTDOWOW."
      ctaBanner="Free SEO Audit for Your Business"
      keywords={[
        'Justdowow Digital Marketing Agency',
        'Digital Marketing Agency Justdowow',
        'Justdowow Marketing Agency',
        'SEO Agency Justdowow',
        'Social Media Marketing Justdowow',
        'PPC Company Justdowow',
        'Performance Marketing Justdowow',
        'Branding Agency Justdowow',
        'Google Ads Agency Justdowow',
        'Lead Generation Justdowow',
        'Content Marketing Justdowow',
        'Creative Marketing Agency Justdowow',
      ]}
      services={[
        'SEO Services',
        'Local SEO Services',
        'Google Ads / PPC Management',
        'Social Media Marketing',
        'SMO Services',
        'Performance Marketing',
        'Content Marketing',
        'Branding & Creative Design',
        'Lead Generation Services',
        'E-commerce Marketing',
        'Website Development & Marketing',
        'Video Editing & Content Creation',
      ]}
    />
  )
}
