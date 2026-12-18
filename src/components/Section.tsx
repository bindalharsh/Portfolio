import { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  tinted?: boolean;
  children: ReactNode;
}

const Section = ({ id, title, tinted = false, children }: SectionProps) => (
  <section
    id={id}
    className={`py-20 lg:py-28 px-4 sm:px-6 lg:px-8 ${tinted ? 'bg-panel' : ''}`}
  >
    <div className="max-w-6xl mx-auto">
      <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-12 lg:mb-16">
        {title}
      </h2>
      {children}
    </div>
  </section>
);

export default Section;
