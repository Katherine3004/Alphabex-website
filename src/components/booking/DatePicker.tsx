'use client';

import { cn } from '@/utils/cn';
import { getNextDays, getDayName, getDayNumber, isToday } from '@/utils/helpers';

interface DatePickerProps {
  selectedDate: string | null;
  onSelectDate: (date: string) => void;
  daysToShow?: number;
}

export const DatePicker = ({
  selectedDate,
  onSelectDate,
  daysToShow = 14,
}: DatePickerProps) => {
  const dates = getNextDays(daysToShow);

  return (
    <div className="overflow-x-auto pb-2 -mx-2 px-2">
      <div className="flex gap-2 min-w-min">
        {dates.map((date) => {
          const isSelected = selectedDate === date;
          const isTodayDate = isToday(date);

          return (
            <button
              key={date}
              onClick={() => onSelectDate(date)}
              className={cn(
                'flex flex-col items-center px-4 py-3 rounded-2xl transition-all duration-200',
                'min-w-[70px] border-2',
                isSelected
                  ? 'bg-gradient-to-br from-purple-500 to-pink-500 border-transparent text-white shadow-lg scale-105'
                  : 'bg-white border-purple-100 hover:border-purple-300 hover:shadow-md'
              )}
            >
              <span
                className={cn(
                  'text-xs font-medium mb-1',
                  isSelected ? 'text-purple-100' : 'text-gray-500'
                )}
              >
                {getDayName(date)}
              </span>
              <span
                className={cn(
                  'text-lg font-bold',
                  isSelected ? 'text-white' : 'text-gray-800'
                )}
              >
                {getDayNumber(date)}
              </span>
              {isTodayDate && (
                <span
                  className={cn(
                    'text-xs font-medium mt-1',
                    isSelected ? 'text-purple-100' : 'text-purple-500'
                  )}
                >
                  Today
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
