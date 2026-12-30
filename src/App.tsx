import { ArrowUpRight, Play } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ProblemAndProcess } from './components/ProblemAndProcess';
import { RealProductShowcase } from './components/RealProductShowcase';
import { QuickStartGuideShowcase } from './components/QuickStartGuideShowcase';
import { DemoAndAudience } from './components/DemoAndAudience';
import { PricingAndFaq } from './components/PricingAndFaq';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { MEDIA, PAYHIP_CHECKOUT_URL } from './data/siteContent';

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-[#173D33] text-[#1B201E]">
      <Navbar />

      <main>
        {/* Hero — Forest Green canvas showcasing the real COMMAND CENTER screenshot */}
        <section className="pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24 bg-[#173D33] text-[#F7F5EF]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="hero-enter grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
              <div className="lg:col-span-8">
                <p className="text-[12px] font-semibold tracking-[0.16em] text-[#C29A61]">
                  PREPPROFIT BY IZVANTAGE · COMPLETE DIGITAL PACKAGE
                </p>

                <h1 className="mt-4 text-[clamp(2.3rem,4.4vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#F7F5EF] text-balance">
                  Your Meal&nbsp;Prep Business. Better&nbsp;Organised.
                </h1>

                <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-[#F7F5EF]/85 max-w-[60ch]">
                  One practical package built around the <strong className="font-semibold text-[#F7F5EF]">PrepProfit Google Sheets system</strong> — paired with the 11-page Quick-Start Guide PDF and video walkthrough.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
                <a
                  href={PAYHIP_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto lg:w-full items-center justify-center gap-2 bg-[#C29A61] px-7 py-3.5 text-[15px] font-semibold text-[#102B24] hover:bg-[#CFA972] btn-lift whitespace-nowrap"
                >
                  Get PrepProfit — $29
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#demo"
                  className="inline-flex w-full sm:w-auto lg:w-full items-center justify-center gap-2 border border-[#A9BBA8]/45 px-6 py-3.5 text-[14px] font-medium text-[#F7F5EF] hover:border-[#C29A61] hover:text-[#C29A61] btn-lift whitespace-nowrap"
                >
                  <Play className="w-4 h-4 text-[#C29A61]" strokeWidth={1.75} />
                  Watch Product Demo
                </a>
                <p className="text-[12px] text-[#A9BBA8] lg:text-right">
                  $29 one-time via Payhip · Google account required
                </p>
              </div>
            </div>

            {/* Genuine Product Centrepiece — Real COMMAND CENTER Screenshot */}
            <figure className="hero-enter-delay mt-10 lg:mt-12 border border-[#285247] bg-[#F7F5EF] shadow-[0_28px_70px_-28px_rgba(0,0,0,0.55)] overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8D2C3] bg-[#EFECE3] px-4 sm:px-5 py-2.5 text-[12px]">
                <span className="font-semibold text-[#173D33]">
                  COMMAND CENTER — Actual PrepProfit Google Sheets Interface
                </span>
                <a
                  href="#system"
                  className="font-medium text-[#7F5E2B] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Inspect all 7 worksheet screenshots →
                </a>
              </div>
              <div className="bg-[#F7F5EF] p-2 sm:p-3">
                <img
                  src={MEDIA.commandCenter}
                  alt="Actual PrepProfit Weekly Command Center dashboard screenshot inside Google Sheets showing KPIs, production plan, shopping preview, charts and receivables using [DEMO] sample data in AED"
                  className="w-full h-auto block"
                />
              </div>
              <figcaption className="border-t border-[#D8D2C3] bg-[#EFECE3] px-4 sm:px-5 py-2 text-[12px] text-[#4A514E]">
                Genuine screenshot from the Quick-Start Guide. Values shown are fictional [DEMO] data in AED — not a promise of business results.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 1. Package Overview, Problem & 8-Tab Structure */}
        <ProblemAndProcess />

        {/* 2. Genuine Screenshots Across All Real Worksheets */}
        <RealProductShowcase />

        {/* 3. Accompanying 11-Page Quick-Start Guide PDF */}
        <QuickStartGuideShowcase />

        {/* 4. Official Video Walkthrough, Audience & Honest Scope */}
        <DemoAndAudience />

        {/* 5. Complete Package Offer, $29 Pricing & FAQ */}
        <PricingAndFaq />

        {/* 6. Final CTA & Footer */}
        <FinalCtaAndFooter />
      </main>
    </div>
  );
}
