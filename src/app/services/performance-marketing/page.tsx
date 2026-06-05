import ServicePageLayout from '@/components/ServicePageLayout';

export const metadata = {
  title: 'Performance Marketing — Spend Smarter. Scale Faster.',
  description:
    'Full-funnel paid media management across Google, Meta, LinkedIn, YouTube, and beyond — built to drive revenue, not just clicks.',
};

export default function PerformanceMarketingPage() {
  return (
    <ServicePageLayout
      serviceNumber="01"
      title="Performance Marketing"
      heroHeadline="Spend Smarter. Scale Faster. Measure Everything."
      heroSubheadline="Full-funnel paid media management across Google, Meta, LinkedIn, YouTube, and beyond — built to drive revenue, not just clicks."
      tags={['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'YouTube', 'Programmatic', 'Display']}
      problemStatement={[
        "Most businesses aren't losing money because their product is wrong. They're losing it because their campaigns aren't built to convert.",
        'Misaligned audiences. Weak creative. Poor bid strategy. Budgets spread across platforms with no clear attribution. These aren\'t rare problems — they\'re the industry default.',
        'We fix that. Our performance marketing practice is built around one principle: every dollar you put into paid media should be traceable to a business outcome. Not an impression. Not a click. A lead, a sale, a booked call, a revenue event.',
      ]}
      serviceBreakdown={[
        {
          title: 'Google Ads — Search, Shopping & Display',
          description:
            'We build and manage campaigns that capture high-intent demand — people actively searching for what you offer. Tight keyword structure, strong Quality Scores, smart bidding strategies, and ad copy that converts. No wasted impressions, no broad-match guesswork.',
        },
        {
          title: 'Meta Advertising — Facebook & Instagram',
          description:
            'Audience-first paid social, built for both prospecting and retargeting. We develop creative strategy, ad copy, and audience architecture across the funnel — from cold traffic to purchase and retention. We test systematically and scale what works.',
        },
        {
          title: 'LinkedIn Ads',
          description:
            'For B2B brands targeting decision-makers, LinkedIn is one of the highest-intent channels available — when used correctly. We manage sponsored content, lead gen forms, and conversation ads with targeting precision at the company, title, and seniority level.',
        },
        {
          title: 'YouTube & Video Advertising',
          description:
            'Video demand is only growing. We manage YouTube campaigns — from skippable in-stream to discovery ads — paired with creative direction guidance to ensure your video assets actually perform, not just play.',
        },
        {
          title: 'Programmatic & Display',
          description:
            'Retargeting, awareness, and prospecting campaigns across the Google Display Network and programmatic platforms. Managed with frequency caps, audience exclusions, and creative rotation to avoid fatigue and protect your brand.',
        },
      ]}
      process={[
        {
          number: '1',
          title: 'Audit & Discovery',
          description:
            'Before a single campaign is touched, we audit your existing setup — account structure, historical performance, audience data, landing pages, and attribution model. We identify exactly what\'s working, what\'s wasted, and where the biggest opportunities are.',
        },
        {
          number: '2',
          title: 'Strategy & Architecture',
          description:
            'We build a campaign architecture aligned to your funnel — awareness, consideration, and conversion — with clear KPIs for each stage. Platform selection, budget allocation, audience segmentation, and bidding strategy are defined before launch.',
        },
        {
          number: '3',
          title: 'Creative Development',
          description:
            'Ad performance lives or dies on creative. We develop copy and work closely on visual direction to ensure your ads stop the scroll and drive action. We brief, review, and iterate — and we\'re direct about what needs to change.',
        },
        {
          number: '4',
          title: 'Launch & Active Management',
          description:
            'Active, ongoing management — not set-and-forget. Weekly optimizations, bid adjustments, audience pruning, A/B testing across copy and creative, and budget pacing are all standard operating procedure.',
        },
        {
          number: '5',
          title: 'Reporting & Accountability',
          description:
            'Clean, consistent reporting on a cadence that works for your team. Every dollar accounted for, every metric explained in plain language. We connect channel performance to business outcomes — revenue, pipeline, CAC, ROAS — not just platform-level vanity stats.',
        },
      ]}
      whoIsItFor={[
        'Spending $5,000–$100,000+/month in paid media and want it working harder',
        'Have run ads before but feel like something\'s off — results are inconsistent, CAC is rising, or ROAS has plateaued',
        'Are launching into paid media seriously for the first time and want to build the right foundation',
        'Have an internal marketing team that needs an expert partner to handle paid channels at scale',
        'Are scaling into new markets or launching new products and need fast, data-informed execution',
      ]}
      metrics={[
        { metric: 'ROAS', description: 'Revenue generated per dollar spent on ads' },
        { metric: 'CAC', description: 'Cost to acquire one new customer' },
        { metric: 'CPL', description: 'Cost per qualified lead' },
        { metric: 'CTR', description: 'Quality of creative and audience alignment' },
        { metric: 'CVR', description: 'How well your landing pages convert ad traffic' },
        { metric: 'MER', description: 'Blended efficiency across your full paid media mix' },
      ]}
      faqs={[
        {
          question: 'What platforms do you manage?',
          answer:
            'Google (Search, Shopping, Display, YouTube), Meta (Facebook and Instagram), LinkedIn, and programmatic/display networks. Platform selection depends on your business, audience, and goals — we\'ll recommend the right mix during our strategy call.',
        },
        {
          question: 'Do you require a minimum ad spend?',
          answer:
            'We work best with clients spending a minimum of $5,000/month in media. Below that threshold, the optimization cycles are limited and results tend to be inconsistent. We\'ll be upfront if we don\'t think the engagement makes sense.',
        },
        {
          question: 'Do you handle ad creative?',
          answer:
            'We handle copy and creative direction as a core part of the service. For video and photography assets, we work with your existing materials or can connect you with production partners.',
        },
        {
          question: 'How long before I start seeing results?',
          answer:
            'It depends on the channel and your baseline, but most clients see meaningful directional data within the first 30 days. Significant performance improvements typically emerge in weeks 6–10 as optimization cycles compound.',
        },
        {
          question: 'How is your fee structured?',
          answer:
            'We charge a management fee based on scope and ad spend. You own all ad accounts, all data, and all creative assets — always. We don\'t mark up media spend.',
        },
        {
          question: 'What does reporting look like?',
          answer:
            'Weekly performance summaries and monthly deep-dive reports. You\'ll also have access to a live dashboard with real-time campaign data. No waiting until the end of the month to know what\'s happening.',
        },
        {
          question: "What if it's not working?",
          answer:
            "We don't hide behind activity metrics when performance is off. If results aren't trending in the right direction, we tell you what's wrong and what we're changing — and why. Transparency isn't a bonus here; it's the baseline.",
        },
      ]}
      ctaHeadline="Ready to Make Your Ad Spend Work?"
      ctaBody="Schedule a free 30-minute strategy call. Come with your current setup, your goals, and your questions. We'll come with an honest read on where you are and a clear path to where you want to be."
      defaultService="Performance Marketing"
    />
  );
}
