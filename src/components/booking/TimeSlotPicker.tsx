'use client';

import { cn } from '@/utils/cn';
import { formatTime } from '@/utils/helpers';

interface TimeSlot {
  start: string;
  end: string;
  available: boolean;
}

interface TimeSlotPickerProps {
  timeSlots: TimeSlot[];
  selectedSlot: string | null;
  onSelectSlot: (slot: string) => void;
}

export const TimeSlotPicker = ({
  timeSlots,
  selectedSlot,
  onSelectSlot,
}: TimeSlotPickerProps) => {
  const morningSlots = timeSlots.filter((slot) => {
    const hour = parseInt(slot.start.split(':')[0], 10);
    return hour < 12;
  });

  const afternoonSlots = timeSlots.filter((slot) => {
    const hour = parseInt(slot.start.split(':')[0], 10);
    return hour >= 12;
  });

  const renderSlot = (slot: TimeSlot) => {
    const isSelected = selectedSlot === slot.start;
    const isDisabled = !slot.available;

    return (
      <button
        key={slot.start}
        onClick={() => slot.available && onSelectSlot(slot.start)}
        disabled={isDisabled}
        className={cn(
          'px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200',
          'border-2',
          isSelected
            ? 'bg-purple-500 border-purple-500 text-white shadow-lg scale-105'
            : isDisabled
            ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
            : 'bg-white border-purple-100 text-gray-700 hover:border-purple-300 hover:shadow-md'
        )}
      >
        {formatTime(slot.start)}
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {morningSlots.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-gray-500 mb-3 flex items-center gap-2">
            <span>🌅</span> Morning
          </h4>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {morningSlots.map(renderSlot)}
          </div>
        </div>
      )}

      {afternoonSlots.length > 0 && (
        <div>
          <h4 className="text-sm font-semibold text-gray-500 mb-3 flex items-center gap-2">
            <span>☀️</span> Afternoon
          </h4>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {afternoonSlots.map(renderSlot)}
          </div>
        </div>
      )}
    </div>
  );
};
