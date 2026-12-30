import { ArrowUpRight } from 'lucide-react';
import { PAYHIP_CHECKOUT_URL } from '../data/siteContent';
import { Reveal } from './Reveal';

export function FinalCtaAndFooter() {
  return (
    <>
      <section className="py-20 lg:py-28 bg-[#173D33] text-[#F7F5EF] border-t border-[#285247]">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8 text-center">
          <Reveal>
            <p className="text-[12px] font-semibold tracking-[0.16em] text-[#C29A61]">
              PLAN · PREP · PROFIT
            </p>
            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.1] tracking-[-0.02em] text-balance">
              Spend Less Time Managing the Mess. More Time Running Your Business.
            </h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-[#F7F5EF]/80 max-w-xl mx-auto">
              Bring your ingredients, recipes, orders and weekly production into one structured Google Sheets system.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={PAYHIP_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#C29A61] px-8 py-4 text-[15px] font-semibold text-[#102B24] hover:bg-[#CFA972] btn-lift whitespace-nowrap"
              >
                Get PrepProfit — $29
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#demo"
                className="inline-flex w-full sm:w-auto items-center justify-center border border-[#F7F5EF]/35 px-7 py-4 text-[15px] font-medium text-[#F7F5EF] hover:border-[#C29A61] hover:text-[#C29A61] btn-lift whitespace-nowrap"
              >
                Watch Product Demo
              </a>
            </div>
            <p className="mt-4 text-[13px] text-[#F7F5EF]/65">
              One-time payment via Payhip · Google account &amp; Google Sheets required
            </p>
          </Reveal>
        </div>
      </section>

      <footer className="bg-[#102B24] text-[#F7F5EF]/80 border-t border-[#285247]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <p className="font-display text-[22px] font-medium text-[#F7F5EF]">
                PrepProfit
              </p>
              <p className="mt-1 text-[13px] text-[#C29A61]">
                PrepProfit by IzVantage
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[14px] text-[#F7F5EF]/80"
            >
              <a href="#system" className="hover:text-[#F7F5EF] transition-colors">
                System
              </a>
              <a href="#quick-start-guide" className="hover:text-[#F7F5EF] transition-colors">
                Quick-Start Guide
              </a>
              <a href="#demo" className="hover:text-[#F7F5EF] transition-colors">
                Demo
              </a>
              <a href="#pricing" className="hover:text-[#F7F5EF] transition-colors">
                Pricing
              </a>
              <a href="#faq" className="hover:text-[#F7F5EF] transition-colors">
                FAQ
              </a>
              <a
                href={PAYHIP_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C29A61] hover:text-[#CFA972] font-medium transition-colors"
              >
                Buy on Payhip
              </a>
            </nav>
          </div>

          <div className="mt-8 pt-6 border-t border-[#285247] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#F7F5EF]/60">
            <div className="flex flex-col gap-1">
              <p>© {new Date().getFullYear()} IzVantage. All rights reserved.</p>
              <p>
                PrepProfit runs on Google Sheets and Google Apps Script. Google Sheets is a product of Google LLC.
              </p>
            </div>
            <a href="https://fazier.com" target="_blank" rel="noopener noreferrer">
              <img src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=light" alt="Launched on Fazier" width="250" height="54" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
