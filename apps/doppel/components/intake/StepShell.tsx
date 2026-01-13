import * as React from 'react';

interface StepShellProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function StepShell({ title, description, children }: StepShellProps) {
  return (
    <div className="glass-card rounded-2xl p-6">
      <h2 className="text-2xl font-semibold text-white">{title}</h2>
      <p className="mt-2 text-sm text-textMutedDark">{description}</p>
      <div className="mt-6 space-y-4">{children}</div>
    </div>
  );
}
