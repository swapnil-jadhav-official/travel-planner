import Link from 'next/link';

const services = [
  { label: 'Performance Marketing', href: '/services/performance-marketing' },
  { label: 'E-Commerce Growth', href: '/services/ecommerce' },
  { label: 'All-in-One Digital Marketing', href: '/services/all-in-one' },
  { label: 'Website & Automation', href: '/services/website-automation' },
];

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border)',
        backgroundColor: 'var(--bg-secondary)',
        padding: '48px 24px 32px',
        marginTop: 0,
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 48,
            marginBottom: 48,
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 6,
                  background: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                  fontWeight: 700,
                  color: '#080808',
                }}
              >
                M
              </div>
              <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>
                Marketry
              </span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, maxWidth: 240 }}>
              Senior-level digital marketing execution for growth-oriented businesses in the western market.
            </p>
          </div>

          {/* Services */}
          <div>
            <p
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: 'var(--text-muted)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}
            >
              Services
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {services.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  style={{ fontSize: 13, color: 'var(--text-secondary)', textDecoration: 'none' }}
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: 'var(--text-muted)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}
            >
              Get In Touch
            </p>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Schedule a free 30-minute strategy call. No commitment. No pitch deck.
            </p>
            <Link
              href="/contact"
              style={{
                display: 'inline-block',
                marginTop: 12,
                padding: '7px 16px',
                borderRadius: 6,
                fontSize: 13,
                fontWeight: 500,
                color: '#080808',
                backgroundColor: '#4ade80',
                textDecoration: 'none',
              }}
            >
              Book a Call
            </Link>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--border)',
            paddingTop: 24,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            © 2024 Marketry. All rights reserved.
          </p>
          <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            Performance marketing for the western market.
          </p>
        </div>
      </div>
    </footer>
  );
}
