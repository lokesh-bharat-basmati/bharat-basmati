import { useEffect, useRef, useState } from 'react'
import { whatsappNumber } from '../../config/contactDetails.js'
import { submitEnquiry } from '../../services/enquiryService.js'
import './EnquiryWidget.css'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  preferredContactMethod: '',
  enquiryType: 'GENERAL',
  subject: '',
  message: '',
}

function EnquiryMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.5 11.4a8.5 8.5 0 0 1-12.6 7.4L3 20l1.3-4.7a8.5 8.5 0 1 1 16.2-3.9Z" />
      <path d="M8.5 9.2c.6 2.7 2.1 4.2 4.9 5l1.1-1.3 2 .9c-.2 1.3-1.1 2.1-2.4 2.1-3.9-.2-7.6-3.9-7.8-7.8 0-1.3.8-2.2 2.1-2.4l.9 2-1.3 1.5Z" />
    </svg>
  )
}

function CloseMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  )
}

function EnquiryWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(null)
  const nameInputRef = useRef(null)
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello Bharat Basmati, I have a query.')}`
    : ''

  useEffect(() => {
    if (!isOpen) return undefined

    nameInputRef.current?.focus()
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setError('')
  }

  const closePanel = () => {
    setIsOpen(false)
    setError('')
    setSuccess(null)
    setForm({ ...initialForm })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    const email = form.email.trim()
    const phone = form.phone.trim()
    if (!email && !phone) {
      setError('Please provide an email address or phone number so we can reach you.')
      return
    }
    if (form.preferredContactMethod === 'EMAIL' && !email) {
      setError('Add your email address or choose a different contact method.')
      return
    }
    if (['PHONE', 'WHATSAPP'].includes(form.preferredContactMethod) && !phone) {
      setError('Add your phone number or choose a different contact method.')
      return
    }

    setIsSubmitting(true)

    try {
      const result = await submitEnquiry({
        ...form,
        email: email || null,
        phone: phone || null,
        preferredContactMethod: form.preferredContactMethod || null,
      })
      setSuccess(result)
    } catch (submissionError) {
      setError(submissionError.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="enquiry-widget">
      {isOpen && (
        <section
          id="enquiry-panel"
          className="enquiry-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="enquiry-panel-title"
          aria-describedby="enquiry-panel-description"
        >
          <div className="enquiry-panel-heading">
            <div>
              <p className="enquiry-panel-eyebrow">Bharat Basmati</p>
              <h2 id="enquiry-panel-title">Let’s talk rice.</h2>
              <p id="enquiry-panel-description">Send us your question and our team will be in touch.</p>
            </div>
            <button className="enquiry-close" type="button" onClick={closePanel} aria-label="Close enquiry form">
              <CloseMark />
            </button>
            <span className="enquiry-heading-ornament" aria-hidden="true" />
          </div>

          {success ? (
            <div className="enquiry-success" role="status" aria-live="polite">
              <span className="enquiry-success-mark" aria-hidden="true">✓</span>
              <p className="enquiry-success-eyebrow">Message received</p>
              <h3>Thank you for reaching out.</h3>
              <p>Our team will be in touch. Keep this reference for your records:</p>
              <code>{success.referenceCode}</code>
              <button className="enquiry-submit enquiry-success-close" type="button" onClick={closePanel}>
                Done
              </button>
            </div>
          ) : (
            <form className="enquiry-form" onSubmit={handleSubmit}>
              <div className="enquiry-field">
                <label htmlFor="enquiry-name">Your name <span>*</span></label>
                <input
                  ref={nameInputRef}
                  id="enquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={120}
                  value={form.name}
                  onChange={updateField}
                  placeholder="How should we address you?"
                  required
                />
              </div>

              <div className="enquiry-field-row">
                <div className="enquiry-field">
                  <label htmlFor="enquiry-email">Email</label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    value={form.email}
                    onChange={updateField}
                    placeholder="you@example.com"
                  />
                </div>
                <div className="enquiry-field">
                  <label htmlFor="enquiry-phone">Phone</label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={30}
                    value={form.phone}
                    onChange={updateField}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
              <p className="enquiry-contact-hint">Please provide at least one: email or phone.</p>

              <div className="enquiry-field-row">
                <div className="enquiry-field">
                  <label htmlFor="enquiry-contact-method">Preferred contact</label>
                  <select
                    id="enquiry-contact-method"
                    name="preferredContactMethod"
                    value={form.preferredContactMethod}
                    onChange={updateField}
                  >
                    <option value="">Any method</option>
                    <option value="EMAIL">Email</option>
                    <option value="PHONE">Phone</option>
                    <option value="WHATSAPP">WhatsApp</option>
                  </select>
                </div>
                <div className="enquiry-field">
                  <label htmlFor="enquiry-type">What’s this about?</label>
                  <select id="enquiry-type" name="enquiryType" value={form.enquiryType} onChange={updateField}>
                    <option value="GENERAL">General question</option>
                    <option value="PRODUCT">Our rice</option>
                    <option value="ORDER">An order</option>
                    <option value="DISTRIBUTION">Distribution</option>
                    <option value="CAREERS">Careers</option>
                    <option value="OTHER">Something else</option>
                  </select>
                </div>
              </div>

              <div className="enquiry-field">
                <label htmlFor="enquiry-subject">Subject <span>*</span></label>
                <input
                  id="enquiry-subject"
                  name="subject"
                  type="text"
                  maxLength={160}
                  value={form.subject}
                  onChange={updateField}
                  placeholder="A short subject line"
                  required
                />
              </div>

              <div className="enquiry-field">
                <label htmlFor="enquiry-message">Your message <span>*</span></label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={4}
                  maxLength={5000}
                  value={form.message}
                  onChange={updateField}
                  placeholder="Tell us how we can help..."
                  required
                />
                <span className="enquiry-character-count">{form.message.length}/5000</span>
              </div>

              {error && <p className="enquiry-error" role="alert">{error}</p>}
              <p className="enquiry-privacy-note">Your details will only be used to respond to your enquiry.</p>
              <button className="enquiry-submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending…' : 'Send enquiry'}
                <span aria-hidden="true">↗</span>
              </button>
            </form>
          )}
        </section>
      )}

      <div className="enquiry-widget-actions">
        {whatsappHref ? (
          <a
            className="enquiry-whatsapp-launcher"
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with Bharat Basmati on WhatsApp"
          >
            <EnquiryMark />
            <span>WhatsApp</span>
          </a>
        ) : (
          <button
            className="enquiry-whatsapp-launcher is-unconfigured"
            type="button"
            disabled
            title="Add VITE_WHATSAPP_NUMBER to enable WhatsApp chat"
            aria-label="WhatsApp chat is not configured"
          >
            <EnquiryMark />
            <span>WhatsApp</span>
          </button>
        )}
        <button
          className="enquiry-open-launcher"
          type="button"
          aria-expanded={isOpen}
          aria-controls="enquiry-panel"
          onClick={() => (isOpen ? closePanel() : setIsOpen(true))}
        >
          <span className="enquiry-open-icon" aria-hidden="true">✉</span>
          <span>{isOpen ? 'Close' : 'Ask us'}</span>
        </button>
      </div>
    </div>
  )
}

export default EnquiryWidget
