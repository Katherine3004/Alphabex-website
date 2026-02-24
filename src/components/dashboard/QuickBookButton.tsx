'use client';

import Link from 'next/link';
import { SubjectInfo } from '@/types';
import { cn } from '@/utils/cn';

interface QuickBookButtonProps {
  subject: SubjectInfo;
}

export const QuickBookButton = ({ subject }: QuickBookButtonProps) => {
  return (
    <Link
      href={`/browse?subject=${subject.id}`}
      className={cn(
        'flex flex-col items-center justify-center p-6 rounded-3xl',
        'transition-all duration-300 hover:scale-105 hover:shadow-xl',
        'shadow-lg group'
      )}
      style={{ backgroundColor: subject.bgColor }}
    >
      <span className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
        {subject.emoji}
      </span>
      <span
        className="font-bold text-lg"
        style={{ color: subject.color }}
      >
        {subject.name}
      </span>
      <span className="text-sm text-gray-500 mt-1">Book now</span>
    </Link>
  );
};
