import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS, PAYHIP_CHECKOUT_URL } from '../data/siteContent';
import { Reveal } from './Reveal';

const PACKAGE_OFFER_ITEMS = [
  {
    title: 'PrepProfit Google Sheets system (Core product)',
    detail: 'All 8 worksheets including COMMAND CENTER, INGREDIENTS, MENU & RECIPES, RECIPE BUILDER, ORDER REGISTER, WEEKLY OPERATIONS, START HERE and hidden CALC ENGINE, with included Google Apps Script workflows.',
  },
  {
    title: 'Quick-Start Guide PDF (11 pages)',
    detail: 'Sections 01–10 covering initial setup, currency selector, worked [DEMO] examples, automatic vs. manual clarity, glossary and troubleshooting.',
  },
  {
    title: 'Product demonstration video',
    detail: 'Visual walkthrough demonstrating how the worksheets connect and operate in practice inside Google Sheets.',
  },
];

export function PricingAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Pricing — Complete Package Offer */}
      <section
        id="pricing"
        className="py-20 lg:py-28 bg-[#EFECE3] text-[#1B201E] border-t border-[#D8D2C3]"
      >
        <div className="mx-auto max-w-[1060px] px-5 sm:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-[12px] font-semibold tracking-[0.12em] text-[#7F5E2B]">
                ONE-TIME PURCHASE
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,3vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#173D33] text-balance">
                PrepProfit — The Meal Prep Business Management System.
              </h2>
              <p className="mt-3 text-[16px] leading-[1.6] text-[#4A514E]">
                One purchase, delivered securely through Payhip. No recurring monthly subscription.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-12 border border-[#173D33]">
              {/* Left Forest Green Price Anchor */}
              <div className="md:col-span-5 bg-[#173D33] text-[#F7F5EF] p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="font-display text-[26px] font-medium">PrepProfit</p>
                  <p className="mt-1 text-[13px] text-[#A9BBA8]">
                    by IzVantage · Complete Digital Package
                  </p>

                  <div className="mt-8 flex items-baseline gap-3">
                    <span className="font-display text-[4rem] font-medium leading-none text-[#F7F5EF] tabular-nums">
                      $29
                    </span>
                    <span className="text-[14px] font-medium text-[#C29A61]">
                      one-time
                    </span>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href={PAYHIP_CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#C29A61] px-6 py-4 text-[15px] font-semibold text-[#102B24] hover:bg-[#CFA972] btn-lift"
                  >
                    Get PrepProfit — $29
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <p className="mt-3 text-center text-[12px] text-[#A9BBA8]">
                    Checkout &amp; delivery handled by Payhip · Google account required
                  </p>
                </div>
              </div>

              {/* Right Warm Ivory Package Contents */}
              <div className="md:col-span-7 bg-[#F7F5EF] p-8 sm:p-10 flex flex-col justify-between gap-7">
                <div>
                  <h3 className="font-sans text-[15px] font-semibold text-[#173D33]">
                    Everything included in your purchase
                  </h3>
                  <ul className="mt-5 space-y-5">
                    {PACKAGE_OFFER_ITEMS.map((item) => (
                      <li key={item.title} className="flex items-start gap-3">
                        <Check
                          className="w-4 h-4 mt-1 text-[#C29A61] shrink-0"
                          strokeWidth={2.5}
                        />
                        <div>
                          <p className="text-[15px] font-semibold text-[#173D33]">
                            {item.title}
                          </p>
                          <p className="mt-1 text-[13.5px] leading-[1.55] text-[#4A514E]">
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#D8D2C3] text-[13px] leading-[1.6] text-[#4A514E]">
                  Includes fictional <span className="font-mono text-[12px] text-[#173D33]">[DEMO]</span> sample records so you can see how formulas connect before replacing them with your own business data.
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ — Clean Editorial Accordion */}
      <section
        id="faq"
        className="py-20 lg:py-28 bg-[#F7F5EF] text-[#1B201E] border-t border-[#D8D2C3]"
      >
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <Reveal>
            <div className="text-center">
              <p className="text-[12px] font-semibold tracking-[0.12em] text-[#7F5E2B]">
                FREQUENTLY ASKED QUESTIONS
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,3vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.015em] text-[#173D33]">
                Clear answers before you buy.
              </h2>
            </div>

            <div className="mt-12 border-t border-[#D8D2C3] divide-y divide-[#D8D2C3]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `faq-panel-${idx}`;
                const buttonId = `faq-button-${idx}`;
                return (
                  <div key={item.question}>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left hover:text-[#173D33] transition-colors"
                    >
                      <span className="font-sans text-[16px] sm:text-[17px] font-semibold text-[#173D33]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#7F5E2B] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="pb-6 pr-8 text-[15px] leading-[1.7] text-[#4A514E]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
