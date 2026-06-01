import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import SEOPage from '@/components/SEOPage'

export const Route = createFileRoute('/digital-marketing-agency-noida')({
  head: () => ({
    meta: [
      { title: 'Best Digital Marketing Agency in Noida | SEO, PPC & Social Media — JUSTDOWOW' },
      { name: 'description', content: 'JUSTDOWOW is the best digital marketing agency in Noida. Expert SEO, Google Ads, Social Media Marketing, Branding & Performance Marketing services. Get free consultation!' },
      { name: 'keywords', content: 'Digital Marketing Agency in Noida, Best Digital Marketing Agency Noida, SEO Agency Noida, Google Ads Noida, Social Media Marketing Noida, PPC Company Noida, Performance Marketing Noida' },
      { property: 'og:title', content: 'Best Digital Marketing Agency in Noida | JUSTDOWOW' },
      { property: 'og:description', content: 'Boost your business with result-driven SEO, social media marketing, Google Ads, branding, and performance marketing services in Noida.' },
      { property: 'og:url', content: 'https://justdowow.com/digital-marketing-agency-noida' },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: 'https://justdowow.com/logo.png' },
      { property: 'og:image:alt', content: 'JUSTDOWOW — Best Digital Marketing Agency in Noida' },
      { name: 'twitter:title', content: 'Best Digital Marketing Agency in Noida | JUSTDOWOW' },
      { name: 'twitter:description', content: 'Boost your business with result-driven SEO, social media marketing, Google Ads, branding, and performance marketing services in Noida.' },
    ],
    links: [
      { rel: 'canonical', href: 'https://justdowow.com/digital-marketing-agency-noida' },
    ],
  }),
  component: NoidaPage,
})

function NoidaPage() {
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
      city="Noida"
      schemaCity="Noida"
      headline="Best Digital Marketing Agency in Noida for SEO, PPC & Online Growth"
      subheadline="Boost your business with result-driven SEO, social media marketing, Google Ads, branding, and performance marketing services in Noida."
      ctaBanner="Free SEO Audit for Noida Businesses"
      keywords={[
        'Digital Marketing Agency in Noida',
        'Best Digital Marketing Agency Noida',
        'Noida Digital Marketing Agency',
        'Top Marketing Agency in Noida',
        'SEO Agency in Noida',
        'Social Media Marketing Agency Noida',
        'PPC Company in Noida',
        'Performance Marketing Agency Noida',
        'Branding Agency in Noida',
        'Google Ads Agency Noida',
        'Lead Generation Company Noida',
        'Local SEO Services Noida',
      ]}
      services={[
        'SEO Services in Noida',
        'Local SEO Services Noida',
        'Google Ads / PPC Management',
        'Social Media Marketing',
        'SMO Services Noida',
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
