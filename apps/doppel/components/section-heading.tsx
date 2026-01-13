import * as React from 'react';

import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ title, eyebrow, description, align = 'left' }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'space-y-4',
        align === 'center' ? 'mx-auto text-center' : 'text-left'
      )}
    >
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-aqua">{eyebrow}</p>
      ) : null}
      <h2 className="text-3xl font-semibold text-white md:text-4xl">{title}</h2>
      {description ? (
        <p className="text-base text-textMutedDark md:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
