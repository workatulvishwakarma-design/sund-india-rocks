'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PageHero from '@/components/ui/PageHero';
import SectionLabel from '@/components/ui/SectionLabel';
import { ArrowRight, MapPin, Phone, Mail, Clock } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const CONTACT_INFO = [
  { icon: MapPin, label: 'Visit Us', value: 'Rajsamand, Rajasthan, India — 313326' },
  { icon: Phone, label: 'Call Us', value: '+91-2952-243333' },
  { icon: Mail, label: 'Email', value: 'exports@sggroup.com', href: 'mailto:exports@sggroup.com' },
  { icon: Clock, label: 'Hours', value: 'Mon — Sat: 9:00 AM — 7:00 PM IST' },
];

export default function ContactContent() {
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const splitRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [formData, setFormData] = useState({
    name: '', company: '', email: '', phone: '', message: '', stone: ''
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Info cards stagger
      if (infoRef.current) {
        Array.from(infoRef.current.children).forEach((card, i) => {
          gsap.fromTo(card,
            { x: -30, opacity: 0 },
            {
              x: 0, opacity: 1,
              duration: 0.7, delay: 0.3 + i * 0.1, ease: 'power3.out',
              scrollTrigger: { trigger: infoRef.current, start: 'top 85%', toggleActions: 'play none none none' }
            }
          );
        });
      }

      // Form fields sequential reveal
      if (formRef.current) {
        const fields = formRef.current.querySelectorAll('.form-field');
        fields.forEach((field, i) => {
          gsap.fromTo(field,
            { y: 30, opacity: 0 },
            {
              y: 0, opacity: 1,
              duration: 0.6, delay: 0.2 + i * 0.08, ease: 'power3.out',
              scrollTrigger: { trigger: formRef.current, start: 'top 80%', toggleActions: 'play none none none' }
            }
          );
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    // Simulate sending
    setTimeout(() => setFormState('sent'), 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <>
      <PageHero
        tag="Contact"
        headline="Let's Build Together."
        description="Whether you're sourcing for a major development or exploring material options — our team is ready to help."
      />

      {/* Split Screen Contact Section */}
      <section ref={splitRef} style={{ backgroundColor: 'var(--color-cream)', padding: 'clamp(4rem, 8vw, 8rem) 0' }}>
        <div className="container-wide contact-split" style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 'clamp(3rem, 6vw, 6rem)', alignItems: 'start' }}>
          
          {/* Left: Contact Information */}
          <div>
            <SectionLabel>Get in Touch</SectionLabel>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em',
              color: 'var(--color-charcoal)', margin: '1rem 0 2.5rem',
            }}>
              We Respond<br />Within 24 Hours.
            </h2>

            <div ref={infoRef} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {CONTACT_INFO.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="card-lift" style={{
                    display: 'flex', alignItems: 'flex-start', gap: '1.25rem',
                    padding: '1.5rem', backgroundColor: 'var(--color-warm-white)',
                    border: '1px solid var(--color-divider)', borderRadius: 'var(--radius-lg)',
                  }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: '50%',
                      backgroundColor: 'var(--color-stone-50)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      <Icon size={18} color="var(--color-maroon)" strokeWidth={1.5} />
                    </div>
                    <div>
                      <span style={{
                        fontFamily: 'var(--font-display)', fontSize: '0.625rem', fontWeight: 700,
                        letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-stone-400)',
                        display: 'block', marginBottom: '0.25rem',
                      }}>
                        {item.label}
                      </span>
                      {item.href ? (
                        <a href={item.href} style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--color-charcoal)', textDecoration: 'none', transition: 'color 0.3s' }}
                          onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-maroon)'}
                          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-charcoal)'}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.9375rem', color: 'var(--color-charcoal)' }}>
                          {item.value}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Map embed area */}
            <div style={{
              marginTop: '2rem', aspectRatio: '16/9', borderRadius: 'var(--radius-lg)',
              overflow: 'hidden', backgroundColor: 'var(--color-stone-100)',
              border: '1px solid var(--color-divider)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-stone-400)' }}>
                Rajsamand, Rajasthan — India
              </span>
            </div>
          </div>

          {/* Right: Premium Form */}
          <div style={{
            padding: 'clamp(2.5rem, 5vw, 4rem)',
            backgroundColor: 'var(--color-warm-white)',
            border: '1px solid var(--color-divider)',
            borderRadius: 'var(--radius-xl)',
          }}>
            {formState === 'sent' ? (
              <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <div style={{
                  width: 80, height: 80, borderRadius: '50%', margin: '0 auto 2rem',
                  backgroundColor: 'rgba(107, 29, 42, 0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{ fontSize: '2rem' }}>✓</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-charcoal)', marginBottom: '1rem' }}>
                  Message Sent
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-charcoal-muted)', lineHeight: 1.7 }}>
                  Thank you for reaching out. Our team will review your inquiry and respond within 24 hours.
                </p>
              </div>
            ) : (
              <>
                <div style={{ marginBottom: '2.5rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-charcoal)', marginBottom: '0.5rem' }}>
                    Request a Quote
                  </h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--color-charcoal-muted)' }}>
                    Share your project details and we&apos;ll prepare a tailored proposal.
                  </p>
                </div>

                <form ref={formRef} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  <div className="form-field" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input name="name" value={formData.name} onChange={handleChange} required className="elegant-input" placeholder="Your name" style={{ fontSize: '1rem' }} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Company</label>
                      <input name="company" value={formData.company} onChange={handleChange} className="elegant-input" placeholder="Company name" style={{ fontSize: '1rem' }} />
                    </div>
                  </div>

                  <div className="form-field" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input name="email" type="email" value={formData.email} onChange={handleChange} required className="elegant-input" placeholder="email@company.com" style={{ fontSize: '1rem' }} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone</label>
                      <input name="phone" value={formData.phone} onChange={handleChange} className="elegant-input" placeholder="+91 XXXXX XXXXX" style={{ fontSize: '1rem' }} />
                    </div>
                  </div>

                  <div className="form-field form-group">
                    <label className="form-label">Stone Type Interest</label>
                    <select name="stone" value={formData.stone} onChange={handleChange} className="elegant-input" style={{ fontSize: '1rem', cursor: 'pointer' }}>
                      <option value="">Select stone type...</option>
                      <option value="absolute-black">Absolute Black</option>
                      <option value="steel-grey">Steel Grey</option>
                      <option value="ivory-fantasy">Ivory Fantasy</option>
                      <option value="rajasthan-black">Rajasthan Black</option>
                      <option value="multiple">Multiple Varieties</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-field form-group">
                    <label className="form-label">Project Details *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="elegant-input"
                      placeholder="Tell us about your project requirements, quantities, specifications..."
                      style={{ fontSize: '1rem', minHeight: 120, resize: 'vertical' }}
                    />
                  </div>

                  <div className="form-field">
                    <button
                      type="submit"
                      disabled={formState === 'sending'}
                      className="btn-primary"
                      style={{ width: '100%', justifyContent: 'center', padding: '1.25rem 2rem', opacity: formState === 'sending' ? 0.7 : 1 }}
                    >
                      <span>{formState === 'sending' ? 'Sending...' : 'Submit Inquiry'}</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
