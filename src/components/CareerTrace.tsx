// Career drawn as a distributed trace: one span per role, to scale by month.
const START_YEAR = 2021;
const START_MONTH = 12;

const monthsSinceStart = (year: number, month: number) =>
  (year - START_YEAR) * 12 + (month - START_MONTH);

const spans = [
  { name: 'PharmEasy', role: 'Software Engineer', duration: 'Nov 2025 – Present', from: [2025, 11], to: null, target: 'experience' },
  { name: 'Softfairy Consulting', role: 'SAP ABAP Internship', duration: 'Aug 2025 – Sept 2025', from: [2025, 8], to: [2025, 9], target: 'experience' },
  { name: 'Sahajanand Technology', role: 'Software Developer Intern', duration: 'Jan 2025 – May 2025', from: [2025, 1], to: [2025, 5], target: 'experience' },
  { name: 'IIIT Surat', role: 'Bachelor of Technology', duration: 'Dec 2021 – Aug 2025', from: [2021, 12], to: [2025, 8], target: 'about' },
];

const CareerTrace = () => {
  const now = new Date();
  const total = monthsSinceStart(now.getFullYear(), now.getMonth() + 1) + 1;
  const years = Array.from(
    { length: now.getFullYear() - START_YEAR },
    (_, i) => START_YEAR + 1 + i
  );
  const percent = (months: number) => `${(months / total) * 100}%`;

  return (
    <div className="rounded-2xl border border-line bg-panel px-4 py-5 sm:px-6">
      <ul>
        {spans.map((span, index) => {
          const start = monthsSinceStart(span.from[0], span.from[1]);
          const end = span.to ? monthsSinceStart(span.to[0], span.to[1]) + 1 : total;
          return (
            <li key={span.name}>
              <a
                href={`#${span.target}`}
                className="group grid md:grid-cols-[15rem_1fr] gap-x-6 gap-y-2 items-center py-2.5"
              >
                <span className="flex md:block items-baseline justify-between gap-3">
                  <span className="block font-semibold group-hover:text-gold transition-colors">
                    {span.name}
                  </span>
                  <span className="block text-sm text-muted text-right md:text-left">
                    <span className="hidden md:inline">{span.role}</span>
                    <span className="md:hidden">{span.duration}</span>
                  </span>
                </span>
                <span className="relative block h-3 md:h-8 rounded bg-ink">
                  <span
                    className={`trace-bar absolute inset-y-0 rounded ${span.to ? 'bg-leaf/50 group-hover:bg-leaf' : 'bg-gold'} transition-colors`}
                    style={{
                      left: percent(start),
                      width: percent(end - start),
                      animationDelay: `${(spans.length - index) * 150}ms`,
                    }}
                  />
                  <span
                    className={`hidden md:block absolute top-1/2 -translate-y-1/2 text-sm whitespace-nowrap ${start === 0 ? 'left-3 font-medium text-mist group-hover:text-ink' : 'pr-3 text-muted'}`}
                    style={start === 0 ? undefined : { right: percent(total - start) }}
                  >
                    {span.duration}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <div className="md:ml-[16.5rem] relative h-6 mt-1 border-t border-line text-xs text-muted" aria-hidden="true">
        {years.map((year) => (
          <span
            key={year}
            className="absolute top-0 border-l border-line pl-1.5 pt-1.5"
            style={{ left: percent(monthsSinceStart(year, 1)) }}
          >
            {year}
          </span>
        ))}
      </div>
    </div>
  );
};

export default CareerTrace;
