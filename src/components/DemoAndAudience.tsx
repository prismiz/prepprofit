import { ExternalLink, Play } from 'lucide-react';
import {
  ACCURATE_BOUNDARIES,
  AUDIENCE_PROFILES,
  MEDIA,
  YOUTUBE_DEMO_URL,
  YOUTUBE_EMBED_URL,
} from '../data/siteContent';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function DemoAndAudience() {
  return (
    <>
      {/* Product Demonstration — Deep Forest Green */}
      <section
        id="demo"
        className="py-20 lg:py-28 bg-[#102B24] text-[#F7F5EF] border-t border-[#285247]"
      >
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-[12px] font-semibold tracking-[0.12em] text-[#C29A61]">
                  PRODUCT WALKTHROUGH
                </p>
                <h2 className="mt-3 text-[clamp(1.9rem,3vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.015em] text-balance">
                  Watch the real PrepProfit workbook in action.
                </h2>
                <p className="mt-3 text-[16px] leading-[1.65] text-[#F7F5EF]/80">
                  See how ingredients, recipes, customer orders, production planning and shopping lists operate together inside Google Sheets.
                </p>
              </div>
              <a
                href={YOUTUBE_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#F7F5EF] border border-[#C29A61]/60 px-4 py-2.5 hover:bg-[#173D33] btn-lift whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <Play className="w-4 h-4 text-[#C29A61]" strokeWidth={1.75} />
                Open on YouTube
                <ExternalLink className="w-3.5 h-3.5 text-[#C29A61]" />
              </a>
            </div>

            <div className="mt-10 overflow-hidden border border-[#285247] bg-[#0B1E19] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
              <div className="relative w-full aspect-video">
                <iframe
                  src={YOUTUBE_EMBED_URL}
                  title="PrepProfit Product Demonstration Video"
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
            <p className="mt-4 text-[13px] text-[#F7F5EF]/65">
              If your browser or network blocks embedded video playback, watch directly via{' '}
              <a
                href={YOUTUBE_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-[#C29A61] hover:text-[#CFA972]"
              >
                the official YouTube walkthrough
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* Who It Is For & System Boundaries — Warm Ivory Editorial Split */}
      <section className="py-20 lg:py-28 bg-[#F7F5EF] text-[#1B201E] border-t border-[#D8D2C3]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between gap-8">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.12em] text-[#7F5E2B]">
                    WHO IT IS BUILT FOR
                  </p>
                  <h2 className="mt-3 text-[clamp(1.9rem,3vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[#173D33] text-balance">
                    Practical structure for serious small food businesses.
                  </h2>
                  <p className="mt-4 text-[16px] leading-[1.65] text-[#4A514E]">
                    PrepProfit is designed for operators who want clear unit economics and calm prep weeks — without adopting an enterprise ERP or monthly SaaS stack.
                  </p>
                </div>

                <div className="overflow-hidden border border-[#D8D2C3] flex-1 min-h-[260px]">
                  <SafeImage
                    src={MEDIA.workspacePhoto}
                    alt="Organised commercial meal-prep counter with lidded glass containers, digital scale, fresh rosemary and lemon"
                    fallbackTitle="Organised meal-prep kitchen counter"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between gap-10">
                <div className="border-t border-[#D8D2C3] divide-y divide-[#D8D2C3]">
                  {AUDIENCE_PROFILES.map((profile, idx) => (
                    <div
                      key={profile.title}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 items-baseline"
                    >
                      <h3 className="sm:col-span-5 font-sans text-[16px] font-semibold text-[#173D33]">
                        <span className="font-mono text-[12px] text-[#7F5E2B] mr-2.5 tabular-nums">
                          0{idx + 1}.
                        </span>
                        {profile.title}
                      </h3>
                      <p className="sm:col-span-7 text-[14px] leading-[1.6] text-[#4A514E]">
                        {profile.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border border-[#173D33] bg-[#EFECE3] p-6 sm:p-7">
                  <h3 className="font-sans text-[15px] font-semibold text-[#173D33]">
                    Scope &amp; financial definitions — stated plainly
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[#4A514E]">
                    Confirm these operational boundaries before purchasing:
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[14px] leading-[1.55] text-[#1B201E]">
                    {ACCURATE_BOUNDARIES.map((note) => (
                      <li key={note} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 bg-[#C29A61] shrink-0"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
