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
    align === 'center'
      ? 'mx-auto text-center items-center'
      : 'text-left items-start';

  return (
    <div className={`flex max-w-2xl flex-col gap-2.5 ${alignClasses}`}>
      <span className="text-sm font-semibold tracking-wide text-[#D4AF37]">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-zinc-300 sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
};
