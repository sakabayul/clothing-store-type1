import * as React from 'react';
import { cn } from '../lib/utils';

interface LoadingSpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg';
}

const spinnerSizes = {
  sm: 'h-5 w-5',
  md: 'h-8 w-8',
  lg: 'h-12 w-12',
};

function LoadingSpinner({ className, size = 'md', ...props }: LoadingSpinnerProps) {
  return (
    <div className={cn('flex items-center justify-center', className)} {...props}>
      <span
        className={cn(
          'inline-block animate-spin rounded-full border-2 border-current border-t-transparent',
          spinnerSizes[size],
        )}
      />
    </div>
  );
}

export { LoadingSpinner };
