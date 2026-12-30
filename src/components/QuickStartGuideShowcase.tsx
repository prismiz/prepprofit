import { useState } from 'react';
import { BookOpen, FileText } from 'lucide-react';
import { MEDIA, QUICK_START_GUIDE_SECTIONS } from '../data/siteContent';
import { Reveal } from './Reveal';

type GuidePreviewMode = 'cover' | 'overview' | 'glossary' | 'troubleshooting';

const PREVIEW_TABS: { id: GuidePreviewMode; label: string }[] = [
  { id: 'cover', label: 'Cover (p. 1)' },
  { id: 'overview', label: 'Overview (p. 2)' },
  { id: 'glossary', label: 'Key Terms (p. 10)' },
  { id: 'troubleshooting', label: 'Troubleshooting (p. 11)' },
];

export function QuickStartGuideShowcase() {
  const [preview, setPreview] = useState<GuidePreviewMode>('cover');

  return (
    <section
      id="quick-start-guide"
      className="scroll-mt-16 py-20 lg:py-28 bg-[#EFECE3] text-[#1B201E] border-t border-[#D8D2C3]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Authentic PDF Cover & Selected Page Preview */}
            <div className="lg:col-span-5">
              <div
                role="tablist"
                aria-label="Quick-Start Guide preview pages"
                className="flex flex-wrap gap-1 border-b border-[#D8D2C3] mb-4"
              >
                {PREVIEW_TABS.map((tab) => {
                  const active = preview === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPreview(tab.id)}
                      className={`px-3 py-2 text-[11px] font-semibold border-b-2 transition-colors whitespace-nowrap ${
                        active
                          ? 'border-[#173D33] text-[#173D33]'
                          : 'border-transparent text-[#4A514E] hover:text-[#173D33]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Paper-proportioned PDF Preview Frame */}
              <div className="border border-[#C9C2B2] shadow-[0_22px_50px_-24px_rgba(23,61,51,0.3)] aspect-[210/297] w-full max-w-[440px] mx-auto lg:mx-0 flex flex-col overflow-hidden">
                {preview === 'cover' && (
                  <div className="flex-1 bg-[#122620] text-[#F7F5EF] p-8 sm:p-10 flex flex-col justify-between">
                    <div>
                      <div className="w-16 h-1 bg-[#C29A61]" />
                      <p className="mt-12 text-[11px] font-semibold tracking-[0.14em] text-[#C29A61]">
                        MEAL-PREP BUSINESS OPERATING SYSTEM
                      </p>
                      <h3 className="mt-3 font-display text-[1.9rem] sm:text-[2.1rem] leading-[1.08] font-medium tracking-tight text-[#F7F5EF]">
                        PREPPROFIT
                        <br />
                        THE QUICK-START GUIDE
                      </h3>
                      <div className="mt-5 h-px w-full bg-[#C29A61]" />
                      <p className="mt-6 text-[15px] font-medium text-[#F7F5EF]">
                        Run your kitchen. Know your numbers.
                      </p>
                      <p className="mt-4 text-[13px] leading-[1.6] text-[#F7F5EF]/80">
                        A practical operating guide to ingredient costing, meal profitability, customer orders, weekly kitchen production and stock-adjusted purchasing in Google Sheets.
                      </p>
                    </div>

                    <div className="space-y-10">
                      <p className="text-[12px] font-medium tracking-[0.16em] text-[#F7F5EF]/90">
                        PLAN · PREP · PROFIT
                      </p>
                      <p className="text-[10px] font-semibold tracking-[0.14em] text-[#F7F5EF]/75">
                        PREPPROFIT | PLAN · PREP · PROFIT
                      </p>
                    </div>
                  </div>
                )}

                {preview === 'overview' && (
                  <div className="flex-1 bg-white text-[#1B201E] p-6 sm:p-7 flex flex-col justify-between text-[12px]">
                    <div className="space-y-3">
                      <p className="text-[10px] font-semibold tracking-[0.1em] text-[#7F5E2B]">
                        SECTION 01 · WELCOME &amp; OVERVIEW
                      </p>
                      <h3 className="font-display text-[22px] font-medium text-[#173D33] leading-tight">
                        Welcome to PrepProfit
                      </h3>
                      <p className="leading-[1.5] text-[#4A514E]">
                        PrepProfit brings ingredients, recipes, orders, production planning and weekly purchasing into one organised Google Sheets workspace.
                      </p>
                      <div className="border border-[#D8D2C3] bg-[#F7F5EF] p-2.5 text-[11px] text-[#1B201E]">
                        <strong className="font-semibold">Start at your own pace.</strong> Begin with your ingredients, build your recipes and menu, then record customer orders.
                      </div>
                      <p className="font-semibold text-[#173D33] pt-1">The eight worksheets</p>
                      <div className="border border-[#D8D2C3] divide-y divide-[#E6E1D5] text-[10px]">
                        <div className="grid grid-cols-12 bg-[#122620] text-[#F7F5EF] px-2 py-1 font-semibold gap-1">
                          <span className="col-span-1">#</span>
                          <span className="col-span-5">Worksheet</span>
                          <span className="col-span-6">Purpose</span>
                        </div>
                        {[
                          ['01', 'START HERE', 'Onboarding, rules & currency setup.'],
                          ['02', 'COMMAND CENTER', 'Portions, sales, contribution & charts.'],
                          ['03', 'INGREDIENTS', 'Pack sizes, unit costs & manual stock.'],
                          ['04', 'MENU & RECIPES', 'Prices, direct costs & margins.'],
                          ['05', 'RECIPE BUILDER', 'Batch & per-portion quantities.'],
                          ['06', 'ORDER REGISTER', 'Order lines, statuses & balances.'],
                          ['07', 'WEEKLY OPERATIONS', 'Production plan, shopping & checklist.'],
                          ['08', 'CALC ENGINE', 'Background formula & lookup sheet.'],
                        ].map(([num, name, desc]) => (
                          <div key={num} className="grid grid-cols-12 px-2 py-1 gap-1">
                            <span className="col-span-1 font-mono text-[#7F5E2B]">{num}</span>
                            <span className="col-span-5 font-semibold text-[#1B201E] truncate">{name}</span>
                            <span className="col-span-6 text-[#4A514E] truncate">{desc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#E6E1D5] flex justify-between text-[10px] text-[#4A514E]">
                      <span>PREPPROFIT — THE QUICK-START GUIDE</span>
                      <span>Page 2 of 11</span>
                    </div>
                  </div>
                )}

                {preview === 'glossary' && (
                  <div className="flex-1 bg-white text-[#1B201E] p-6 sm:p-7 flex flex-col justify-between text-[12px]">
                    <div className="space-y-3">
                      <p className="text-[10px] font-semibold tracking-[0.1em] text-[#7F5E2B]">
                        SECTION 09 · OPERATING CLARITY
                      </p>
                      <h3 className="font-display text-[22px] font-medium text-[#173D33] leading-tight">
                        Automatic vs. Manual &amp; Key Terms
                      </h3>
                      <div>
                        <p className="font-semibold text-[#173D33]">Calculated automatically</p>
                        <p className="mt-1 text-[11px] leading-[1.5] text-[#4A514E]">
                          Ingredient cost per base unit; recipe batch and per-portion ingredient costs; meal direct variable costs and contribution margin; effective prices, balance and payment status; confirmed production portions; stock-adjusted shopping quantities; dashboard KPIs and charts.
                        </p>
                      </div>
                      <div className="pt-1">
                        <p className="font-semibold text-[#173D33]">Essential glossary</p>
                        <div className="mt-1.5 border border-[#D8D2C3] divide-y divide-[#E6E1D5] text-[10.5px]">
                          {[
                            ['Base Unit', 'Standard recipe unit: g, ml or pcs.'],
                            ['Pack Size', 'Base units inside one supplier pack (1 kg = 1,000 g).'],
                            ['Recipe Yield', 'Number of portions produced by one full batch.'],
                            ['Contribution', 'Selling price less direct variable overheads.'],
                            ['Confirmed Order', 'Approved order feeding production & shopping.'],
                            ['Stock-adjusted', 'Demand minus recorded stock, rounded up to whole packs.'],
                          ].map(([term, def]) => (
                            <div key={term} className="grid grid-cols-12 px-2 py-1.5 gap-1">
                              <span className="col-span-4 font-semibold text-[#173D33]">{term}</span>
                              <span className="col-span-8 text-[#4A514E]">{def}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#E6E1D5] flex justify-between text-[10px] text-[#4A514E]">
                      <span>PREPPROFIT — THE QUICK-START GUIDE</span>
                      <span>Page 10 of 11</span>
                    </div>
                  </div>
                )}

                {preview === 'troubleshooting' && (
                  <div className="flex-1 bg-white text-[#1B201E] p-6 sm:p-7 flex flex-col justify-between text-[12px]">
                    <div className="space-y-3">
                      <p className="text-[10px] font-semibold tracking-[0.1em] text-[#7F5E2B]">
                        SECTION 10 · GOVERNANCE &amp; TROUBLESHOOTING
                      </p>
                      <h3 className="font-display text-[21px] font-medium text-[#173D33] leading-tight">
                        Important Notes &amp; Troubleshooting
                      </h3>
                      <div className="border border-[#D8D2C3] bg-[#F7F5EF] p-2.5 text-[10.5px] leading-[1.45] text-[#1B201E]">
                        <strong className="font-semibold">Important reset warning:</strong> Do not run <em>Build / Reset PrepProfit System</em> on a populated live workbook. Do not edit CALC ENGINE during routine use.
                      </div>
                      <div className="border border-[#D8D2C3] divide-y divide-[#E6E1D5] text-[10px]">
                        <div className="grid grid-cols-12 bg-[#122620] text-[#F7F5EF] px-2 py-1 font-semibold">
                          <span className="col-span-4">Problem</span>
                          <span className="col-span-8">What to check</span>
                        </div>
                        {[
                          ['Confirmed order missing', 'Check Order Status & delivery date against active window.'],
                          ['Ingredient missing', 'Check Stock on Hand & Meal/Ingredient ID links.'],
                          ['Cost 1,000x off', 'Use 1,000 for a 1 kg pack measured in g, not 1.'],
                          ['Currency labels wrong', 'Check START HERE!D34 and the E34:G34 preview.'],
                          ['Unexpected balance', 'Review Amount Received, balance and order status.'],
                        ].map(([prob, fix]) => (
                          <div key={prob} className="grid grid-cols-12 px-2 py-1.5 gap-1">
                            <span className="col-span-4 font-semibold text-[#173D33]">{prob}</span>
                            <span className="col-span-8 text-[#4A514E]">{fix}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-1">
                        <p className="text-[10px] font-medium text-[#4A514E] mb-1">
                          Includes real annotated screenshots (Pages 3–9):
                        </p>
                        <img
                          src={MEDIA.startHereCurrency}
                          alt="Real START HERE currency preview excerpt from page 3 of the guide"
                          className="w-full h-auto border border-[#D8D2C3]"
                        />
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#E6E1D5] flex justify-between text-[10px] text-[#4A514E]">
                      <span>PREPPROFIT — THE QUICK-START GUIDE</span>
                      <span>Page 11 of 11</span>
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-3 text-[12px] text-[#4A514E] text-center lg:text-left">
                Selected content previews from the 11-page PDF included with purchase via Payhip.
              </p>
            </div>

            {/* Right Column: Verbatim 10-Section Guide Contents */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] text-[#7F5E2B]">
                <BookOpen className="w-4 h-4" />
                INCLUDED COMPANION PDF
              </div>
              <h2 className="mt-3 text-[clamp(1.9rem,3vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#173D33] text-balance">
                The PrepProfit Quick-Start Guide (11 pages).
              </h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-[#4A514E] max-w-[60ch]">
                Included with the Google Sheets system so you never have to guess how the tabs connect, which fields are editable, or what PrepProfit calculates automatically versus what you manage manually.
              </p>

              <div className="mt-8 border-t border-[#C9C2B2] divide-y divide-[#C9C2B2]">
                {QUICK_START_GUIDE_SECTIONS.map((item) => (
                  <div
                    key={item.section}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline"
                  >
                    <div className="sm:col-span-5 flex items-baseline gap-2.5">
                      <span className="font-mono text-[12px] text-[#7F5E2B] tabular-nums shrink-0">
                        {item.section}
                      </span>
                      <h3 className="font-sans text-[14px] font-semibold text-[#173D33]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="sm:col-span-6 text-[13px] leading-[1.55] text-[#4A514E]">
                      {item.summary}
                    </p>
                    <span className="sm:col-span-1 font-mono text-[11px] text-[#4A514E] sm:text-right shrink-0">
                      {item.page}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2.5 text-[13px] text-[#173D33] font-medium">
                <FileText className="w-4 h-4 text-[#7F5E2B] shrink-0" />
                <span>Delivered as part of your $29 Payhip purchase — full PDF is not publicly downloadable here.</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
