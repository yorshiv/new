import { useState } from 'react'

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

interface ContactFormProps {
  formName?: string
  title?: string
  subtitle?: string
}

export default function ContactForm({ formName = 'contact', title = 'Start Your Growth Journey', subtitle = 'Fill out the form below and we\'ll get back to you within 24 hours.' }: ContactFormProps) {
  const [fields, setFields] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFields({ ...fields, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await fetch('/contact-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': formName, ...fields }),
      })
      setSubmitted(true)
    } catch {
      setSubmitted(true)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="glass-card p-10 text-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">Message Received!</h3>
        <p className="text-slate-400">Thank you for reaching out. Our team will contact you within 24 hours.</p>
      </div>
    )
  }

  return (
    <div className="glass-card p-8 md:p-10">
      {title && (
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
          <p className="text-slate-400 text-sm">{subtitle}</p>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="hidden" name="form-name" value={formName} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-400 text-sm mb-2">Your Name *</label>
            <input
              type="text"
              name="name"
              value={fields.name}
              onChange={handleChange}
              required
              placeholder="John Smith"
              className="form-input"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-sm mb-2">Email Address *</label>
            <input
              type="email"
              name="email"
              value={fields.email}
              onChange={handleChange}
              required
              placeholder="john@company.com"
              className="form-input"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-400 text-sm mb-2">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={fields.phone}
              onChange={handleChange}
              placeholder="+91 99900 66953"
              className="form-input"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-sm mb-2">Service Needed</label>
            <select
              name="service"
              value={fields.service}
              onChange={handleChange}
              className="form-input"
            >
              <option value="">Select a service</option>
              <option value="seo">SEO Services</option>
              <option value="ppc">Google Ads / PPC</option>
              <option value="social">Social Media Marketing</option>
              <option value="branding">Branding & Design</option>
              <option value="web">Website Development</option>
              <option value="video">Video Editing & Content</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-slate-400 text-sm mb-2">Message</label>
          <textarea
            name="message"
            value={fields.message}
            onChange={handleChange}
            rows={4}
            placeholder="Tell us about your project and goals..."
            className="form-input resize-none"
          />
        </div>

        <button type="submit" disabled={loading} className="glow-btn w-full justify-center">
          <span>{loading ? 'Sending...' : 'Send Message & Get Free Consultation'}</span>
          {!loading && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          )}
        </button>
      </form>
    </div>
  )
}
