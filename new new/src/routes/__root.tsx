import { HeadContent, Outlet, Scripts, createRootRoute, useRouter } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import '../styles.css'

const GA_ID = 'G-Y7EY90JSCX'

function GoogleAnalyticsTracker() {
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = router.subscribe('onResolved', ({ toLocation }) => {
      if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
        ;(window as any).gtag('config', GA_ID, {
          page_path: toLocation.pathname + (toLocation.search ?? ''),
        })
      }
    })
    return unsubscribe
  }, [router])

  return null
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'JUSTDOWOW — Premium Digital Marketing Agency' },
      { name: 'description', content: 'JUSTDOWOW is a premium digital marketing agency specializing in SEO, Google Ads, Social Media Marketing, Branding & Performance Marketing in Delhi NCR.' },
      { name: 'keywords', content: 'digital marketing agency, SEO, Google Ads, social media marketing, branding, performance marketing, Noida, Delhi, Tronica City' },
      { name: 'author', content: 'JUSTDOWOW Digital Marketing Agency' },
      { name: 'robots', content: 'index, follow' },
      { name: 'geo.region', content: 'IN-UP' },
      { name: 'geo.placename', content: 'Delhi NCR, India' },
      { property: 'og:site_name', content: 'JUSTDOWOW Digital Marketing Agency' },
      { property: 'og:title', content: 'JUSTDOWOW — Premium Digital Marketing Agency' },
      { property: 'og:description', content: 'We create strategies, content, and campaigns that turn attention into growth.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: 'https://justdowow.com/logo.png' },
      { property: 'og:image:alt', content: 'JUSTDOWOW Digital Marketing Agency' },
      { property: 'og:locale', content: 'en_IN' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: '@justdowow' },
      { name: 'twitter:image', content: 'https://justdowow.com/logo.png' },
    ],
    links: [
      { rel: 'icon', href: '/favicon.ico' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap' },
    ],
  }),
  shellComponent: RootDocument,
})

function CursorGlow() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px'
        cursorRef.current.style.top = e.clientY + 'px'
      }
      setTimeout(() => {
        if (trailRef.current) {
          trailRef.current.style.left = e.clientX + 'px'
          trailRef.current.style.top = e.clientY + 'px'
        }
      }, 80)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <>
      <div ref={cursorRef} className="cursor-glow" />
      <div ref={trailRef} className="cursor-trail" />
    </>
  )
}

function LoadingScreen() {
  return (
    <div className="loading-screen" id="loading-screen">
      <div style={{ textAlign: 'center' }}>
        <div className="gradient-text" style={{ fontSize: '32px', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: '8px' }}>
          JUSTDOWOW
        </div>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Loading Premium Experience
        </p>
        <div className="loading-bar-container">
          <div className="loading-bar-fill" />
        </div>
      </div>
    </div>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        {/* Google Analytics 4 */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`,
          }}
        />
      </head>
      <body>
        <GoogleAnalyticsTracker />
        <LoadingScreen />
        <CursorGlow />
        <Navbar />
        <main>{children}</main>
        <Footer />

        {/* Floating WhatsApp */}
        <a href="https://wa.me/919990066953" target="_blank" rel="noopener noreferrer"
          className="whatsapp-float" aria-label="Chat on WhatsApp">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.139.567 4.143 1.543 5.876L.057 23.929l6.253-1.469A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.69-.5-5.24-1.374l-.376-.21-3.866.908.977-3.773-.232-.39A10 10 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
          </svg>
        </a>

        <Scripts />
      </body>
    </html>
  )
}
