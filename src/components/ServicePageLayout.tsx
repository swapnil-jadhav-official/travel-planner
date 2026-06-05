'use client';

import { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import StrategyCallModal from './StrategyCallModal';

interface Metric {
  metric: string;
  description: string;
}

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

interface Props {
  serviceNumber: string;
  title: string;
  heroHeadline: string;
  heroSubheadline: string;
  problemStatement: string[];
  serviceBreakdown: { title: string; description: string }[];
  process: ProcessStep[];
  whoIsItFor: string[];
  metrics: Metric[];
  faqs: FAQItem[];
  ctaHeadline: string;
  ctaBody: string;
  defaultService: string;
  tags: string[];
}

function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {items.map((item, i) => (
        <div
          key={i}
          style={{
            border: '1px solid var(--border)',
            borderRadius: 8,
            overflow: 'hidden',
            backgroundColor: 'var(--bg-card)',
          }}
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            style={{
              width: '100%',
              padding: '16px 20px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 16,
              textAlign: 'left',
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.4 }}>
              {item.question}
            </span>
            <span style={{ color: '#4ade80', flexShrink: 0, fontSize: 16 }}>
              {open === i ? '−' : '+'}
            </span>
          </button>
          {open === i && (
            <div
              style={{
                padding: '0 20px 16px',
                fontSize: 13,
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: 16,
              }}
            >
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function ServicePageLayout({
  serviceNumber,
  title,
  heroHeadline,
  heroSubheadline,
  problemStatement,
  serviceBreakdown,
  process,
  whoIsItFor,
  metrics,
  faqs,
  ctaHeadline,
  ctaBody,
  defaultService,
  tags,
}: Props) {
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
            padding: '80px 24px 64px',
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
              opacity: 0.35,
              pointerEvents: 'none',
            }}
          />
          <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#4ade80',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  fontFamily: 'monospace',
                }}
              >
                {serviceNumber}
              </span>
              <span style={{ color: 'var(--border)', fontSize: 12 }}>/</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{title}</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(32px, 5.5vw, 58px)',
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                color: 'var(--text-primary)',
                maxWidth: 780,
                marginBottom: 20,
              }}
            >
              {heroHeadline}
            </h1>

            <p
              style={{
                fontSize: 'clamp(14px, 1.8vw, 17px)',
                color: 'var(--text-secondary)',
                lineHeight: 1.65,
                maxWidth: 600,
                marginBottom: 32,
              }}
            >
              {heroSubheadline}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 32 }}>
              {tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: '4px 10px',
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

            <button
              onClick={() => setModalOpen(true)}
              style={{
                padding: '11px 28px',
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
          </div>
        </section>

        {/* Problem statement */}
        <section
          style={{
            borderTop: '1px solid var(--border)',
            borderBottom: '1px solid var(--border)',
            backgroundColor: 'var(--bg-secondary)',
            padding: '64px 24px',
          }}
        >
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 40,
                alignItems: 'start',
              }}
            >
              <div>
                <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
                  The Problem We Solve
                </p>
                <h2 style={{ fontSize: 'clamp(20px, 3vw, 28px)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)', lineHeight: 1.3 }}>
                  Why most businesses aren&apos;t getting the results they deserve
                </h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {problemStatement.map((para, i) => (
                  <p key={i} style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Service breakdown */}
        <section style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px' }}>
          <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
            What&apos;s Included
          </p>
          <h2 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)', marginBottom: 40, lineHeight: 1.2 }}>
            Service Breakdown
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 1, border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' }}>
            {serviceBreakdown.map((item, i) => (
              <div
                key={i}
                style={{
                  padding: '28px 28px',
                  backgroundColor: 'var(--bg-card)',
                  borderRight: (i % 2 === 0 && i < serviceBreakdown.length - 1) ? '1px solid var(--border)' : 'none',
                  borderBottom: i < serviceBreakdown.length - 2 ? '1px solid var(--border)' : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 6,
                      backgroundColor: 'rgba(74,222,128,0.1)',
                      border: '1px solid rgba(74,222,128,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    <span style={{ fontSize: 12, color: '#4ade80' }}>◆</span>
                  </div>
                  <div>
                    <h3 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8, lineHeight: 1.3 }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section
          style={{
            borderTop: '1px solid var(--border)',
            backgroundColor: 'var(--bg-secondary)',
            padding: '80px 24px',
          }}
        >
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
              How We Work
            </p>
            <h2 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)', marginBottom: 48, lineHeight: 1.2 }}>
              Our Process
            </h2>

            <div style={{ position: 'relative' }}>
              <div
                style={{
                  position: 'absolute',
                  left: 13,
                  top: 20,
                  bottom: 20,
                  width: 1,
                  backgroundColor: 'var(--border)',
                }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                {process.map((step) => (
                  <div key={step.number} style={{ display: 'flex', gap: 24, paddingLeft: 4 }}>
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: '50%',
                        backgroundColor: 'var(--bg-card)',
                        border: '1px solid rgba(74,222,128,0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        zIndex: 1,
                        fontFamily: 'monospace',
                        fontSize: 11,
                        fontWeight: 600,
                        color: '#4ade80',
                      }}
                    >
                      {step.number}
                    </div>
                    <div style={{ paddingTop: 4 }}>
                      <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6 }}>
                        {step.title}
                      </h3>
                      <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: 640 }}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Who is it for + Metrics side-by-side */}
        <section style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48 }}>
            {/* Who it's for */}
            <div>
              <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
                Who This Is For
              </p>
              <h2 style={{ fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)', marginBottom: 24, lineHeight: 1.25 }}>
                Built for growth-oriented businesses
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {whoIsItFor.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 12,
                      padding: '12px 16px',
                      borderRadius: 8,
                      border: '1px solid var(--border)',
                      backgroundColor: 'var(--bg-card)',
                    }}
                  >
                    <span style={{ color: '#4ade80', fontSize: 12, marginTop: 1, flexShrink: 0 }}>→</span>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics */}
            <div>
              <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
                Accountability
              </p>
              <h2 style={{ fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)', marginBottom: 24, lineHeight: 1.25 }}>
                The numbers we&apos;re accountable to
              </h2>
              <div
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  overflow: 'hidden',
                }}
              >
                {metrics.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '80px 1fr',
                      gap: 16,
                      padding: '14px 16px',
                      borderBottom: i < metrics.length - 1 ? '1px solid var(--border)' : 'none',
                      backgroundColor: i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-secondary)',
                    }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#4ade80', fontFamily: 'monospace' }}>
                      {m.metric}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                      {m.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section
          style={{
            borderTop: '1px solid var(--border)',
            backgroundColor: 'var(--bg-secondary)',
            padding: '80px 24px',
          }}
        >
          <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
              FAQs
            </p>
            <h2 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)', marginBottom: 36, lineHeight: 1.2 }}>
              Frequently Asked Questions
            </h2>
            <FAQAccordion items={faqs} />
          </div>
        </section>

        {/* CTA */}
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
                  fontSize: 'clamp(22px, 3.5vw, 34px)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: 'var(--text-primary)',
                  marginBottom: 16,
                  lineHeight: 1.2,
                }}
              >
                {ctaHeadline}
              </h2>
              <p style={{ fontSize: 15, color: 'var(--text-secondary)', maxWidth: 480, margin: '0 auto 32px', lineHeight: 1.6 }}>
                {ctaBody}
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
                Schedule My Strategy Call →
              </button>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 12 }}>
                No commitment required. No long-deck sales pitch. Just a direct conversation about your business.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <StrategyCallModal open={modalOpen} onClose={() => setModalOpen(false)} defaultService={defaultService} />
    </>
  );
}
