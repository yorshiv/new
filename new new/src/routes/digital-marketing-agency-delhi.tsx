import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import SEOPage from '@/components/SEOPage'

export const Route = createFileRoute('/digital-marketing-agency-delhi')({
  head: () => ({
    meta: [
      { title: 'Best Digital Marketing Agency in Delhi | SEO, PPC & Social Media — JUSTDOWOW' },
      { name: 'description', content: 'JUSTDOWOW is the best digital marketing agency in Delhi. Expert SEO, Google Ads, Social Media Marketing, Branding & Performance Marketing services. Get free consultation!' },
      { name: 'keywords', content: 'Digital Marketing Agency in Delhi, Best Digital Marketing Agency Delhi, SEO Agency Delhi, Google Ads Delhi, Social Media Marketing Delhi, PPC Company Delhi, Performance Marketing Delhi' },
      { property: 'og:title', content: 'Best Digital Marketing Agency in Delhi | JUSTDOWOW' },
      { property: 'og:description', content: 'Boost your business with result-driven SEO, social media marketing, Google Ads, branding, and performance marketing services in Delhi.' },
      { property: 'og:url', content: 'https://justdowow.com/digital-marketing-agency-delhi' },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: 'https://justdowow.com/logo.png' },
      { property: 'og:image:alt', content: 'JUSTDOWOW — Best Digital Marketing Agency in Delhi' },
      { name: 'twitter:title', content: 'Best Digital Marketing Agency in Delhi | JUSTDOWOW' },
      { name: 'twitter:description', content: 'Boost your business with result-driven SEO, social media marketing, Google Ads, branding, and performance marketing services in Delhi.' },
    ],
    links: [
      { rel: 'canonical', href: 'https://justdowow.com/digital-marketing-agency-delhi' },
    ],
  }),
  component: DelhiPage,
})

function DelhiPage() {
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
      city="Delhi"
      schemaCity="New Delhi"
      headline="Best Digital Marketing Agency in Delhi for SEO, PPC & Online Growth"
      subheadline="Boost your business with result-driven SEO, social media marketing, Google Ads, branding, and performance marketing services in Delhi."
      ctaBanner="Free SEO Audit for Delhi Businesses"
      keywords={[
        'Digital Marketing Agency in Delhi',
        'Best Digital Marketing Agency Delhi',
        'Delhi Digital Marketing Agency',
        'Top Marketing Agency in Delhi',
        'SEO Agency in Delhi',
        'Social Media Marketing Agency Delhi',
        'PPC Company in Delhi',
        'Performance Marketing Agency Delhi',
        'Branding Agency in Delhi',
        'Google Ads Agency Delhi',
        'Lead Generation Company Delhi',
        'Local SEO Services Delhi',
      ]}
      services={[
        'SEO Services in Delhi',
        'Local SEO Services Delhi',
        'Google Ads / PPC Management',
        'Social Media Marketing',
        'SMO Services Delhi',
        'Performance Marketing',
        'Content Marketing',
        'Branding & Creative Design',
        'Lead Generation Services',
        'E-commerce Marketing',
        'Website Marketing Services',
        'Online Advertising Solutions',
      ]}
    />
  )
}
