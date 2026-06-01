import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import SEOPage from '@/components/SEOPage'

export const Route = createFileRoute('/digital-marketing-agency-tronica-city')({
  head: () => ({
    meta: [
      { title: 'Best Digital Marketing Agency in Tronica City | SEO, PPC & Social Media — JUSTDOWOW' },
      { name: 'description', content: 'JUSTDOWOW is the best digital marketing agency in Tronica City. Expert SEO, Google Ads, Social Media Marketing, Branding & Performance Marketing services. Get free consultation!' },
      { name: 'keywords', content: 'Digital Marketing Agency in Tronica City, Best Digital Marketing Agency Tronica City, SEO Agency Tronica City, Google Ads Tronica City, Social Media Marketing Tronica City, PPC Company Tronica City' },
      { property: 'og:title', content: 'Best Digital Marketing Agency in Tronica City | JUSTDOWOW' },
      { property: 'og:description', content: 'Boost your business with result-driven SEO, social media marketing, Google Ads, branding, and performance marketing services in Tronica City.' },
      { property: 'og:url', content: 'https://justdowow.com/digital-marketing-agency-tronica-city' },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: 'https://justdowow.com/logo.png' },
      { property: 'og:image:alt', content: 'JUSTDOWOW — Best Digital Marketing Agency in Tronica City' },
      { name: 'twitter:title', content: 'Best Digital Marketing Agency in Tronica City | JUSTDOWOW' },
      { name: 'twitter:description', content: 'Boost your business with result-driven SEO, social media marketing, Google Ads, branding, and performance marketing services in Tronica City.' },
    ],
    links: [
      { rel: 'canonical', href: 'https://justdowow.com/digital-marketing-agency-tronica-city' },
    ],
  }),
  component: TronicaCityPage,
})

function TronicaCityPage() {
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
      city="Tronica City"
      schemaCity="Tronica City"
      headline="Best Digital Marketing Agency in Tronica City for SEO, PPC & Online Growth"
      subheadline="Boost your business with result-driven SEO, social media marketing, Google Ads, branding, and performance marketing services in Tronica City."
      ctaBanner="Free SEO Audit for Tronica City Businesses"
      keywords={[
        'Digital Marketing Agency in Tronica City',
        'Best Digital Marketing Agency Tronica City',
        'Tronica City Digital Marketing Agency',
        'Top Marketing Agency in Tronica City',
        'SEO Agency in Tronica City',
        'Social Media Marketing Agency Tronica City',
        'PPC Company in Tronica City',
        'Performance Marketing Agency Tronica City',
        'Branding Agency in Tronica City',
        'Google Ads Agency Tronica City',
        'Lead Generation Company Tronica City',
        'Local SEO Services Tronica City',
      ]}
      services={[
        'SEO Services in Tronica City',
        'Local SEO Services Tronica City',
        'Google Ads / PPC Management',
        'Social Media Marketing',
        'SMO Services Tronica City',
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
