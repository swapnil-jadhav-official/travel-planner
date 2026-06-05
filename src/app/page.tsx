'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StrategyCallModal from '@/components/StrategyCallModal';

const services = [
  {
    number: '01',
    title: 'Performance Marketing',
    description:
      'Full-funnel paid media management across Google, Meta, LinkedIn, YouTube, and beyond — built to drive revenue, not just clicks.',
    tags: ['Google Ads', 'Meta', 'LinkedIn', 'YouTube', 'Programmatic'],
    href: '/services/performance-marketing',
    metric: 'ROAS',
    metricDesc: 'Revenue per ad dollar',
  },
  {
    number: '02',
    title: 'E-Commerce Growth',
    description:
      'End-to-end e-commerce growth — platform management, catalog optimization, and performance advertising — built to scale revenue month over month.',
    tags: ['Shopify', 'WooCommerce', 'Google Shopping', 'Meta Ads', 'CRO'],
    href: '/services/ecommerce',
    metric: 'Revenue',
    metricDesc: 'From paid channels',
  },
  {
    number: '03',
    title: 'All-in-One Digital Marketing',
    description:
      'SEO, paid media, email marketing, and social media under a single coordinated strategy — so your channels work together instead of competing.',
    tags: ['SEO', 'Paid Media', 'Email', 'Social Media'],
    href: '/services/all-in-one',
    metric: 'CAC',
    metricDesc: 'Reduced acquisition cost',
  },
  {
    number: '04',
    title: 'Website & Automation',
    description:
      'We build and integrate the systems that turn your website into a lead machine — and automate the workflows that turn leads into closed revenue.',
    tags: ['WordPress', 'HubSpot', 'Salesforce', 'Zapier', 'CRM'],
    href: '/services/website-automation',
    metric: 'Pipeline',
    metricDesc: 'Full sales visibility',
  },
];

const stats = [
  { value: '$50K+', label: 'Monthly ad spend managed' },
  { value: '4', label: 'Core service practices' },
  { value: '30 min', label: 'Free strategy call' },
  { value: '100%', label: 'Data transparency' },
];

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 60 }}>
        {/* Hero */}
        <section
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            padding: '100px 24px 80px',
            position: 'relative',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'linear-gradient(var(--border-subtle) 1px, transparent 1px), linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              opacity: 0.4,
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', maxWidth: 760 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '5px 12px',
                borderRadius: 20,
                border: '1px solid rgba(74,222,128,0.25)',
                backgroundColor: 'rgba(74,222,128,0.06)',
                marginBottom: 28,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  backgroundColor: '#4ade80',
                  boxShadow: '0 0 6px #4ade80',
                }}
              />
              <span style={{ fontSize: 12, color: '#4ade80', fontWeight: 500 }}>
                Digital Marketing Agency — Western Market
              </span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(36px, 6vw, 64px)',
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: 'var(--text-primary)',
                marginBottom: 24,
              }}
            >
              Marketing that{' '}
              <span style={{ color: '#4ade80' }}>moves revenue.</span>
              <br />
              Not just metrics.
            </h1>

            <p
              style={{
                fontSize: 'clamp(15px, 2vw, 18px)',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                maxWidth: 560,
                marginBottom: 40,
              }}
            >
              Senior-level execution across every growth channel — performance marketing, e-commerce, SEO, email, social, and automation — with one accountable partner who reports to revenue.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <button
                onClick={() => setModalOpen(true)}
                style={{
                  padding: '11px 24px',
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 500,
                  color: '#080808',
                  backgroundColor: '#4ade80',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Schedule a Free Strategy Call →
              </button>
              <Link
                href="/services/performance-marketing"
                style={{
                  padding: '11px 24px',
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 450,
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border)',
                  textDecoration: 'none',
                }}
              >
                View Services
              </Link>
            </div>
          </div>
        </section>

        {/* Stats bar */}
        <section
          style={{
            borderTop: '1px solid var(--border)',
            borderBottom: '1px solid var(--border)',
            backgroundColor: 'var(--bg-secondary)',
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: '0 auto',
              padding: '0 24px',
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
            }}
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                style={{
                  padding: '24px 0',
                  borderRight: i < stats.length - 1 ? '1px solid var(--border)' : 'none',
                  paddingLeft: i > 0 ? 32 : 0,
                  paddingRight: i < stats.length - 1 ? 32 : 0,
                }}
              >
                <div
                  style={{
                    fontSize: 'clamp(20px, 3vw, 28px)',
                    fontWeight: 700,
                    color: '#4ade80',
                    letterSpacing: '-0.02em',
                    marginBottom: 4,
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Services grid */}
        <section style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px' }}>
          <div style={{ marginBottom: 48 }}>
            <p
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: 'var(--text-muted)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              Services
            </p>
            <h2
              style={{
                fontSize: 'clamp(24px, 4vw, 36px)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
                maxWidth: 480,
                lineHeight: 1.2,
              }}
            >
              Everything you need to grow. Nothing you don&apos;t.
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              border: '1px solid var(--border)',
              borderRadius: 12,
              overflow: 'hidden',
            }}
          >
            {services.map((service, i) => (
              <Link key={service.href} href={service.href} style={{ textDecoration: 'none' }}>
                <div
                  style={{
                    padding: 32,
                    backgroundColor: 'var(--bg-card)',
                    borderRight: i % 2 === 0 ? '1px solid var(--border)' : 'none',
                    borderBottom: i < 2 ? '1px solid var(--border)' : 'none',
                    height: '100%',
                    transition: 'background-color 0.15s',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.backgroundColor = 'var(--bg-card-hover)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.backgroundColor = 'var(--bg-card)';
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#4ade80', letterSpacing: '0.08em', marginBottom: 16 }}>
                    {service.number}
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 10, letterSpacing: '-0.01em' }}>
                    {service.title}
                  </h3>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 20 }}>
                    {service.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          padding: '3px 10px',
                          borderRadius: 4,
                          fontSize: 11,
                          color: 'var(--text-muted)',
                          border: '1px solid var(--border)',
                          backgroundColor: 'var(--bg-secondary)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>{service.metricDesc}</div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: '#4ade80' }}>{service.metric}</div>
                    </div>
                    <span style={{ fontSize: 12, color: '#4ade80' }}>Learn more →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Why us */}
        <section
          style={{
            borderTop: '1px solid var(--border)',
            backgroundColor: 'var(--bg-secondary)',
            padding: '80px 24px',
          }}
        >
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 48,
                alignItems: 'start',
              }}
            >
              <div>
                <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
                  Why Us
                </p>
                <h2
                  style={{
                    fontSize: 'clamp(22px, 3.5vw, 32px)',
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.2,
                    color: 'var(--text-primary)',
                    marginBottom: 16,
                  }}
                >
                  Senior experience. Not task execution.
                </h2>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  Led by practitioners who have operated at the CMO level across the US, UK, and beyond. You get strategic oversight and channel depth — not an account manager who knows a little about everything.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { title: 'Revenue accountability', desc: 'Every metric connects back to a business outcome. Revenue, pipeline, CAC, ROAS — not vanity stats.' },
                  { title: 'Radical transparency', desc: "When something isn't working, we tell you — and what we're changing. No hiding behind activity." },
                  { title: 'You own everything', desc: 'Ad accounts, creative assets, data — all yours. No lock-in. No markup on media spend.' },
                  { title: 'Coordinated channels', desc: 'Paid data informs SEO. Email amplifies ads. One strategy, not four siloed vendors.' },
                ].map((item) => (
                  <div
                    key={item.title}
                    style={{
                      padding: '16px 20px',
                      borderRadius: 8,
                      border: '1px solid var(--border)',
                      backgroundColor: 'var(--bg-card)',
                    }}
                  >
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: '#4ade80', fontSize: 12 }}>✓</span>
                      {item.title}
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px' }}>
          <div
            style={{
              borderRadius: 12,
              border: '1px solid rgba(74,222,128,0.2)',
              backgroundColor: 'rgba(74,222,128,0.04)',
              padding: 'clamp(32px, 5vw, 56px) clamp(24px, 5vw, 48px)',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%,-50%)',
                width: 400,
                height: 400,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(74,222,128,0.05) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />
            <div style={{ position: 'relative' }}>
              <h2
                style={{
                  fontSize: 'clamp(22px, 4vw, 36px)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: 'var(--text-primary)',
                  marginBottom: 16,
                  lineHeight: 1.2,
                }}
              >
                One call. Clear answers. No pitch deck.
              </h2>
              <p style={{ fontSize: 15, color: 'var(--text-secondary)', maxWidth: 440, margin: '0 auto 32px', lineHeight: 1.6 }}>
                Tell us where you are and where you want to go. We&apos;ll map out what a coordinated marketing program looks like for your specific business.
              </p>
              <button
                onClick={() => setModalOpen(true)}
                style={{
                  padding: '12px 32px',
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 500,
                  color: '#080808',
                  backgroundColor: '#4ade80',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Schedule a Free Strategy Call →
              </button>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 12 }}>
                30 minutes. No commitment. No long sales pitch.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <StrategyCallModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
