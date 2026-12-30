import {
  MEDIA,
  PACKAGE_COMPONENTS,
  PROBLEM_COMPARISONS,
  WORKBOOK_ARCHITECTURE,
} from '../data/siteContent';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function ProblemAndProcess() {
  return (
    <>
      {/* Complete 3-Part Package Strip — Warm Ivory */}
      <section className="py-16 lg:py-20 bg-[#EFECE3] text-[#1B201E] border-b border-[#D8D2C3]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#C9C2B2]">
              <div>
                <p className="text-[12px] font-semibold tracking-[0.12em] text-[#7F5E2B]">
                  COMPLETE DIGITAL PACKAGE · $29 ONE-TIME
                </p>
                <h2 className="mt-2 text-[clamp(1.65rem,2.6vw,2.2rem)] font-medium leading-[1.15] text-[#173D33]">
                  Three components. One straightforward purchase.
                </h2>
              </div>
              <p className="text-[14px] text-[#4A514E] max-w-md">
                The Google Sheets operating system is the core product, paired with the Quick-Start Guide PDF and walkthrough video so you can start cleanly.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#C9C2B2]">
              {PACKAGE_COMPONENTS.map((item) => (
                <div
                  key={item.index}
                  className="py-6 md:py-8 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#7F5E2B]">
                      {item.index} · {item.label}
                    </p>
                    <h3 className="mt-2 font-sans text-[18px] font-semibold text-[#173D33]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4A514E]">
                      {item.description}
                    </p>
                  </div>
                  <p className="text-[12px] font-medium text-[#173D33]">
                    {item.roleNote}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* The Problem — Warm Ivory Editorial Ledger */}
      <section className="py-20 lg:py-28 bg-[#F7F5EF] text-[#1B201E]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <p className="text-[12px] font-semibold tracking-[0.12em] text-[#7F5E2B]">
                  WHY PREPPROFIT EXISTS
                </p>
                <h2 className="mt-3 text-[clamp(1.9rem,3vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#173D33] text-balance">
                  Disconnected spreadsheets force you to guess your numbers every week.
                </h2>
                <p className="mt-4 text-[16px] leading-[1.65] text-[#4A514E]">
                  PrepProfit brings costing, orders, production and purchasing together via linked IDs (<span className="font-mono text-[13px] text-[#173D33]">ING-001</span>, <span className="font-mono text-[13px] text-[#173D33]">MEAL-001</span>, <span className="font-mono text-[13px] text-[#173D33]">ORD-1001</span>, <span className="font-mono text-[13px] text-[#173D33]">LINE-0001</span>).
                </p>

                <div className="mt-8 overflow-hidden border border-[#D8D2C3]">
                  <SafeImage
                    src={MEDIA.ingredientsPhoto}
                    alt="Portioned meal-prep ingredients neatly arranged in ceramic bowls with measuring spoons"
                    fallbackTitle="Portioned meal-prep ingredients"
                    className="w-full h-56 sm:h-64 object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 border-t border-[#D8D2C3] divide-y divide-[#D8D2C3]">
                {PROBLEM_COMPARISONS.map((row) => (
                  <div
                    key={row.index}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6"
                  >
                    <div className="sm:col-span-5">
                      <span className="font-mono text-[12px] text-[#7F5E2B] tabular-nums">
                        {row.index}.
                      </span>
                      <h3 className="mt-1 font-sans text-[16px] font-semibold text-[#173D33]">
                        {row.issue}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.6] text-[#4A514E]">
                        {row.before}
                      </p>
                    </div>
                    <div className="sm:col-span-7 sm:border-l sm:border-[#D8D2C3] sm:pl-6 flex items-center">
                      <p className="text-[14px] leading-[1.6] font-medium text-[#173D33]">
                        {row.after}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The Eight Worksheets — Compact Architecture Overview */}
      <section
        id="architecture"
        className="py-16 lg:py-20 bg-[#EFECE3] text-[#1B201E] border-t border-[#D8D2C3]"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#C9C2B2]">
              <div>
                <p className="text-[12px] font-semibold tracking-[0.12em] text-[#7F5E2B]">
                  HOW THE SYSTEM CONNECTS
                </p>
                <h2 className="mt-2 text-[clamp(1.65rem,2.6vw,2.2rem)] font-medium leading-[1.15] text-[#173D33]">
                  Eight structured worksheets in one Google Sheets workbook.
                </h2>
              </div>
              <p className="font-mono text-[12px] text-[#4A514E] max-w-md md:text-right">
                INGREDIENTS → RECIPE BUILDER → MENU &amp; RECIPES → ORDER REGISTER → WEEKLY OPERATIONS → COMMAND CENTER
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#C9C2B2] text-[12px] font-semibold text-[#173D33]">
                    <th className="py-3.5 pr-4 whitespace-nowrap">#</th>
                    <th className="py-3.5 px-4 whitespace-nowrap">Worksheet</th>
                    <th className="py-3.5 px-4 min-w-[260px]">Purpose</th>
                    <th className="py-3.5 pl-4 whitespace-nowrap">Key / Cadence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8D2C3] text-[14px]">
                  {WORKBOOK_ARCHITECTURE.map((tab) => (
                    <tr key={tab.tabNumber}>
                      <td className="py-3.5 pr-4 font-mono text-[12px] text-[#7F5E2B] tabular-nums align-top">
                        {tab.tabNumber}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[12px] font-medium text-[#173D33] align-top whitespace-nowrap">
                        {tab.sheetName}
                      </td>
                      <td className="py-3.5 px-4 text-[#4A514E] leading-[1.55] align-top">
                        {tab.role}
                      </td>
                      <td className="py-3.5 pl-4 font-mono text-[11px] text-[#4A514E] align-top whitespace-nowrap">
                        {tab.relationalKey}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
