import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
}) => {
  const alignClasses =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`gsap-reveal flex max-w-3xl flex-col gap-3 ${alignClasses}`}>
      <span className="font-mono-hud inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-1 text-xs font-medium tracking-[0.22em] text-[#F7E29C] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[#F7E29C] shadow-[0_0_8px_#D4AF37]" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
};
