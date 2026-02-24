'use client';

import { Card } from '@/components/ui';
import { cn } from '@/utils/cn';

interface StatsCardProps {
  title: string;
  value: number;
  icon: string;
  color: string;
  bgColor: string;
}

export const StatsCard = ({ title, value, icon, color, bgColor }: StatsCardProps) => {
  return (
    <Card className="flex items-center gap-4" padding="md">
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
        style={{ backgroundColor: bgColor }}
      >
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className={cn('text-3xl font-bold')} style={{ color }}>
          {value}
        </p>
      </div>
    </Card>
  );
};
