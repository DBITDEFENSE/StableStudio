import * as React from 'react';

import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-textDark placeholder:text-textMutedDark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua',
      className
    )}
    {...props}
  />
));
Input.displayName = 'Input';

export { Input };
