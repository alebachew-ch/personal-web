import { useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import {
  ACADEMIC_EXPERIENCE,
  CERTIFICATIONS,
  EDUCATION,
  INDUSTRY_EXPERIENCE,
  LANGUAGES,
  LEADERSHIP_ROLES,
  MEMBERSHIPS,
  PEER_REVIEW_JOURNALS,
  PROFILE,
  SKILL_GROUPS,
} from '../data/profile';

type ExperienceTab = 'Academic' | 'Industry' | 'Leadership' | 'Credentials';

const TABS: ExperienceTab[] = ['Academic', 'Industry', 'Leadership', 'Credentials'];

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<ExperienceTab>('Academic');

  return (
    <section
      id="experience"
      className="border-t border-[#1e3a63] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Top biography row with real extracted portrait */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-5">
            <div className="flex items-center gap-5">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border border-[#2d5187] bg-[#f3f6fb]">
                <img
                  src={PROFILE.portraitImage}
                  alt={PROFILE.portraitAlt}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#f3f6fb] md:text-3xl">
                  {PROFILE.fullName}
                </h2>
                <p className="text-xs text-[#8fa6c9]">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {PROFILE.bioParagraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 28)}
                  className="text-sm leading-[1.75] text-[#b7c6de]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {PROFILE.cvDownloads.map((cv) => (
                <a
                  key={cv.href}
                  href={cv.href}
                  download={cv.filename}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[#2d5187] px-3.5 py-2 text-xs font-medium text-[#f3f6fb] transition-colors hover:border-[#e2b13c] hover:text-[#e2b13c]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  {cv.label}
                </a>
              ))}
            </div>
          </div>

          {/* Tabbed experience, leadership & credentials */}
          <div className="lg:col-span-7">
            <div
              role="tablist"
              aria-label="Experience and credentials"
              className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border border-[#1e3a63] bg-[#0d1e3a] p-1"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer min-h-9 ${
                      isActive
                        ? 'bg-[#e2b13c] text-[#071226]'
                        : 'text-[#b7c6de] hover:text-[#f3f6fb]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 border-t border-[#1e3a63]">
              {activeTab === 'Academic' ? (
                <div>
                  {ACADEMIC_EXPERIENCE.map((item) => (
                    <div
                      key={`${item.role}-${item.organization}-${item.period}`}
                      className="grid grid-cols-1 gap-2 border-b border-[#1e3a63] py-6 sm:grid-cols-12 sm:gap-6"
                    >
                      <p className="font-mono tabular-nums text-xs text-[#8fa6c9] sm:col-span-4">
                        {item.period}
                      </p>
                      <div className="space-y-2 sm:col-span-8">
                        <h3 className="font-display text-base font-semibold text-[#f3f6fb]">
                          {item.role}
                          <span className="font-sans font-normal text-[#8fa6c9]">
                            {' '}
                            · {item.organization}
                          </span>
                        </h3>
                        <p className="text-xs text-[#8fa6c9]">
                          {item.sector ? `${item.sector} · ` : ''}
                          {item.location}
                        </p>
                        {item.highlights ? (
                          <ul className="space-y-1.5 pt-1 text-sm leading-relaxed text-[#b7c6de]">
                            {item.highlights.map((line) => (
                              <li key={line}>{line}</li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {activeTab === 'Industry' ? (
                <div>
                  {INDUSTRY_EXPERIENCE.map((item) => (
                    <div
                      key={`${item.organization}-${item.period}`}
                      className="grid grid-cols-1 gap-2 border-b border-[#1e3a63] py-6 sm:grid-cols-12 sm:gap-6"
                    >
                      <p className="font-mono tabular-nums text-xs text-[#8fa6c9] sm:col-span-4">
                        {item.period}
                      </p>
                      <div className="space-y-2 sm:col-span-8">
                        <h3 className="font-display text-base font-semibold text-[#f3f6fb]">
                          {item.role}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#8fa6c9]">
                          <span>{item.organization}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.location}</span>
                          {item.websiteUrl ? (
                            <>
                              <span aria-hidden="true">·</span>
                              <a
                                href={item.websiteUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-[#d7e2f2] hover:text-[#e2b13c]"
                              >
                                Website
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              </a>
                            </>
                          ) : null}
                        </div>
                        {item.highlights ? (
                          <ul className="space-y-2 pt-2 text-sm leading-relaxed text-[#b7c6de]">
                            {item.highlights.map((line) => (
                              <li key={line} className="flex gap-2.5">
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e2b13c]"
                                  aria-hidden="true"
                                />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {activeTab === 'Leadership' ? (
                <div>
                  {LEADERSHIP_ROLES.map((item) => (
                    <div
                      key={`${item.role}-${item.period}`}
                      className="grid grid-cols-1 gap-2 border-b border-[#1e3a63] py-5 sm:grid-cols-12 sm:gap-6"
                    >
                      <p className="font-mono tabular-nums text-xs text-[#8fa6c9] sm:col-span-4">
                        {item.period}
                      </p>
                      <div className="space-y-1 sm:col-span-8">
                        <h3 className="font-display text-base font-semibold text-[#f3f6fb]">
                          {item.role}
                        </h3>
                        <p className="text-sm text-[#b7c6de]">{item.organization}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              {activeTab === 'Credentials' ? (
                <div className="space-y-10 py-6">
                  {/* Education */}
                  <div className="space-y-4">
                    <h3 className="font-display text-lg font-semibold text-[#f3f6fb]">
                      Education
                    </h3>
                    <div className="space-y-4">
                      {EDUCATION.map((edu) => (
                        <div
                          key={edu.degree}
                          className="grid grid-cols-1 gap-2 border-b border-[#1e3a63] pb-4 sm:grid-cols-12 sm:gap-6"
                        >
                          <p className="font-mono tabular-nums text-xs text-[#8fa6c9] sm:col-span-4">
                            {edu.period}
                          </p>
                          <div className="space-y-1 sm:col-span-8">
                            <p className="font-display text-base font-semibold text-[#f3f6fb]">
                              {edu.degree}
                            </p>
                            <p className="text-xs text-[#b7c6de]">
                              {edu.institution} · {edu.location}
                            </p>
                            <p className="text-xs leading-relaxed text-[#8fa6c9]">
                              {edu.thesisOrProject}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  <div className="space-y-3">
                    <h3 className="font-display text-lg font-semibold text-[#f3f6fb]">
                      Certifications &amp; Training
                    </h3>
                    <ul className="grid grid-cols-1 gap-2 text-sm text-[#b7c6de] sm:grid-cols-2">
                      {CERTIFICATIONS.map((cert) => (
                        <li key={cert} className="flex gap-2.5 leading-relaxed">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e2b13c]"
                            aria-hidden="true"
                          />
                          <span>{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Peer Review & Memberships */}
                  <div className="space-y-3 border-t border-[#1e3a63] pt-6">
                    <h3 className="font-display text-lg font-semibold text-[#f3f6fb]">
                      Peer Review &amp; Professional Associations
                    </h3>
                    <ul className="space-y-1.5 text-sm text-[#b7c6de]">
                      {PEER_REVIEW_JOURNALS.map((entry) => (
                        <li key={entry.journal}>
                          <span className="text-[#e5ecf7]">{entry.journal}</span>
                          <span className="text-[#8fa6c9]">
                            {' '}
                            · {entry.publisher}
                            {entry.since ? ` · Since ${entry.since}` : ''}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="pt-2 text-xs text-[#8fa6c9]">
                      Memberships: <span className="text-[#d7e2f2]">{MEMBERSHIPS.join(' · ')}</span>
                    </p>
                  </div>

                  {/* Languages */}
                  <div className="space-y-3 border-t border-[#1e3a63] pt-6">
                    <h3 className="font-display text-lg font-semibold text-[#f3f6fb]">
                      Languages
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[440px] text-left text-xs">
                        <thead>
                          <tr className="border-b border-[#1e3a63] text-[#8fa6c9]">
                            <th className="py-2 pr-4 font-medium">Language</th>
                            <th className="py-2 pr-3 font-medium">Listening</th>
                            <th className="py-2 pr-3 font-medium">Reading</th>
                            <th className="py-2 pr-3 font-medium">Spoken prod.</th>
                            <th className="py-2 pr-3 font-medium">Interaction</th>
                            <th className="py-2 font-medium">Writing</th>
                          </tr>
                        </thead>
                        <tbody>
                          {LANGUAGES.map((lang) => (
                            <tr key={lang.language} className="border-b border-[#1e3a63]/70 last:border-b-0">
                              <td className="py-2.5 pr-4 font-medium text-[#f3f6fb]">
                                {lang.language}
                                {lang.note ? (
                                  <span className="block text-[11px] font-normal text-[#8fa6c9]">
                                    {lang.note}
                                  </span>
                                ) : null}
                              </td>
                              <td className="py-2.5 pr-3 font-mono tabular-nums text-[#d7e2f2]">{lang.listening}</td>
                              <td className="py-2.5 pr-3 font-mono tabular-nums text-[#d7e2f2]">{lang.reading}</td>
                              <td className="py-2.5 pr-3 font-mono tabular-nums text-[#d7e2f2]">{lang.spokenProduction}</td>
                              <td className="py-2.5 pr-3 font-mono tabular-nums text-[#d7e2f2]">{lang.spokenInteraction}</td>
                              <td className="py-2.5 font-mono tabular-nums text-[#d7e2f2]">{lang.writing}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Clean grouped Skills & Competencies row */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#1e3a63] pt-12 md:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => (
            <div key={group.group} className="space-y-3">
              <p className="font-mono tabular-nums text-xs text-[#e2b13c]">
                0{idx + 1}.
              </p>
              <h3 className="font-display text-base font-semibold text-[#f3f6fb]">
                {group.group}
              </h3>
              <p className="text-xs leading-[1.8] text-[#b7c6de]">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
