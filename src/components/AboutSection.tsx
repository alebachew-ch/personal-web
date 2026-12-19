import { CAPABILITIES, EXPERIENCE, PROFILE } from '../data/profile';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-[#232329] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Biography */}
          <div className="space-y-6 lg:col-span-5">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#f4f4f5] md:text-4xl">
              About
            </h2>
            <div className="space-y-4">
              {PROFILE.bioParagraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="text-sm leading-[1.75] text-[#a8a8b3] md:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Right column: Capabilities & Experience */}
          <div className="space-y-12 lg:col-span-7">
            <div className="space-y-5">
              <h3 className="font-display text-lg font-semibold text-[#f4f4f5]">
                Core capabilities
              </h3>
              <div className="grid grid-cols-1 gap-6 border-t border-[#232329] pt-6 sm:grid-cols-3">
                {CAPABILITIES.map((item) => (
                  <div key={item.index} className="space-y-2">
                    <p className="font-mono tabular-nums text-xs text-[#e5a93b]">
                      {item.index}.
                    </p>
                    <h4 className="font-display text-base font-semibold text-[#f4f4f5]">
                      {item.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-[#a8a8b3] md:text-sm">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-display pb-3 text-lg font-semibold text-[#f4f4f5]">
                Experience
              </h3>
              <div className="border-t border-[#232329]">
                {EXPERIENCE.map((item) => (
                  <div
                    key={item.index}
                    className="grid grid-cols-1 gap-2 border-b border-[#232329] py-6 sm:grid-cols-12 sm:gap-6"
                  >
                    <p className="font-mono tabular-nums text-xs text-[#8e8e9a] sm:col-span-4">
                      {item.period}
                    </p>
                    <div className="space-y-1.5 sm:col-span-8">
                      <p className="font-display text-base font-semibold text-[#f4f4f5]">
                        {item.role}
                        <span className="font-sans font-normal text-[#8e8e9a]">
                          {' '}
                          · {item.organization}
                        </span>
                      </p>
                      <p className="text-sm leading-relaxed text-[#a8a8b3]">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
