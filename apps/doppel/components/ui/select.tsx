import * as React from 'react';

import { cn } from '@/lib/utils';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(({ className, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      'w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-textDark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua',
      className
    )}
    {...props}
  />
));
Select.displayName = 'Select';

export { Select };
