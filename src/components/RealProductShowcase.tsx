import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { REAL_SCREENSHOT_TABS } from '../data/siteContent';
import { Reveal } from './Reveal';

export function RealProductShowcase() {
  const [activeId, setActiveId] = useState(REAL_SCREENSHOT_TABS[0].id);
  const [zoomImage, setZoomImage] = useState<{ src: string; alt: string; caption: string } | null>(
    null
  );

  const activeTab =
    REAL_SCREENSHOT_TABS.find((tab) => tab.id === activeId) ?? REAL_SCREENSHOT_TABS[0];

  useEffect(() => {
    if (!zoomImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomImage]);

  return (
    <section
      id="system"
      className="scroll-mt-16 py-20 lg:py-28 bg-[#173D33] text-[#F7F5EF] border-t border-[#285247]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="text-[12px] font-semibold tracking-[0.12em] text-[#C29A61]">
                GENUINE WORKBOOK SCREENSHOTS
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.2vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.015em] text-balance">
                Explore the actual PrepProfit Google Sheets system.
              </h2>
            </div>
            <p className="lg:col-span-5 text-[15px] leading-[1.65] text-[#A9BBA8]">
              Every view below is a real screenshot from the PrepProfit workbook supplied in the official Quick-Start Guide. Click any screenshot to inspect it full-size.
            </p>
          </div>

          {/* Worksheet Tabs */}
          <div
            role="tablist"
            aria-label="Genuine PrepProfit worksheet screenshots"
            className="mt-10 flex items-center overflow-x-auto border-b border-[#285247]"
          >
            {REAL_SCREENSHOT_TABS.map((tab) => {
              const isSelected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(tab.id)}
                  className={`px-4 py-3.5 text-[11px] font-semibold tracking-[0.07em] border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'border-[#C29A61] text-[#F7F5EF]'
                      : 'border-transparent text-[#A9BBA8] hover:text-[#F7F5EF]'
                  }`}
                >
                  {tab.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Active Worksheet Panel */}
          <div
            role="tabpanel"
            aria-label={activeTab.sheetTitle}
            className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
          >
            {/* Copy Column */}
            <div className="lg:col-span-4 space-y-5">
              <div>
                <h3 className="font-sans text-[19px] font-semibold leading-snug text-[#F7F5EF]">
                  {activeTab.sheetTitle}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#F7F5EF]/82">
                  {activeTab.summary}
                </p>
              </div>

              <ul className="border-t border-[#285247] pt-4 space-y-2.5 text-[14px] leading-[1.55] text-[#F7F5EF]/85">
                {activeTab.keyHighlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 bg-[#C29A61] shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="border-t border-[#285247] pt-4 text-[13px] leading-[1.55] text-[#A9BBA8]">
                {activeTab.note}
              </p>
            </div>

            {/* Genuine Screenshot Column */}
            <div className="lg:col-span-8 space-y-5">
              {activeTab.images.map((img) => (
                <figure
                  key={img.src}
                  className="border border-[#285247] bg-[#F7F5EF] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setZoomImage(img)}
                    aria-label={`Enlarge screenshot: ${img.caption}`}
                    className="group block w-full text-left bg-[#F7F5EF] cursor-zoom-in"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-auto block"
                    />
                  </button>
                  <figcaption className="border-t border-[#D8D2C3] bg-[#EFECE3] px-4 py-2.5 flex items-center justify-between gap-4 text-[12px] text-[#4A514E]">
                    <span>{img.caption}</span>
                    <button
                      type="button"
                      onClick={() => setZoomImage(img)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold text-[#173D33] border border-[#C9C2B2] bg-[#F7F5EF] hover:border-[#C29A61] hover:bg-white transition-colors shrink-0"
                    >
                      <Maximize2 className="w-3 h-3 text-[#7F5E2B]" />
                      Enlarge
                    </button>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Lightbox Modal for full-size screenshot inspection */}
      {zoomImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-size PrepProfit screenshot"
          onClick={() => setZoomImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1E19]/92 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[1160px] bg-[#F7F5EF] border border-[#C29A61]/60 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#D8D2C3] bg-[#EFECE3] px-4 py-3">
              <p className="text-[13px] font-medium text-[#173D33] truncate">
                {zoomImage.caption}
              </p>
              <button
                type="button"
                onClick={() => setZoomImage(null)}
                aria-label="Close enlarged screenshot"
                className="inline-flex items-center justify-center w-9 h-9 border border-[#C9C2B2] bg-[#F7F5EF] text-[#173D33] hover:border-[#C29A61] transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-[#F7F5EF] p-3">
              <img
                src={zoomImage.src}
                alt={zoomImage.alt}
                className="w-full h-auto block mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
