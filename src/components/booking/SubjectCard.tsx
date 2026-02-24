'use client';

import { SubjectInfo } from '@/types';
import { cn } from '@/utils/cn';

interface SubjectCardProps {
  subject: SubjectInfo;
  selected?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
}

export const SubjectCard = ({
  subject,
  selected = false,
  onClick,
  size = 'md',
}: SubjectCardProps) => {
  const sizes = {
    sm: 'p-3 text-sm',
    md: 'p-4 sm:p-6',
    lg: 'p-6 sm:p-8',
  };

  const iconSizes = {
    sm: 'text-2xl',
    md: 'text-3xl sm:text-4xl',
    lg: 'text-4xl sm:text-5xl',
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-3xl transition-all duration-300 w-full text-left',
        'hover:scale-[1.02] hover:shadow-xl',
        sizes[size],
        selected
          ? 'ring-4 ring-purple-400 shadow-xl'
          : 'shadow-lg hover:ring-2 hover:ring-purple-200'
      )}
      style={{ backgroundColor: subject.bgColor }}
    >
      <div className="flex flex-col items-center text-center gap-2">
        <span className={cn('mb-2', iconSizes[size])}>{subject.emoji}</span>
        <h3
          className={cn(
            'font-bold',
            size === 'sm' ? 'text-base' : 'text-lg sm:text-xl'
          )}
          style={{ color: subject.color }}
        >
          {subject.name}
        </h3>
      </div>
    </button>
  );
};
