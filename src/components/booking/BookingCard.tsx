'use client';

import { Booking } from '@/types';
import { getSubjectInfo } from '@/data/constants';
import { formatDate, formatTimeRange, getRelativeDay } from '@/utils/helpers';
import { Card, Badge, Button } from '@/components/ui';
import { cn } from '@/utils/cn';

interface BookingCardProps {
  booking: Booking;
  onCancel?: (id: string) => void;
  onReschedule?: (id: string) => void;
  compact?: boolean;
}

export const BookingCard = ({
  booking,
  onCancel,
  onReschedule,
  compact = false,
}: BookingCardProps) => {
  const subjectInfo = getSubjectInfo(booking.subject);

  const statusBadgeVariant = {
    upcoming: 'info' as const,
    completed: 'success' as const,
    cancelled: 'error' as const,
  };

  if (compact) {
    return (
      <Card
        className={cn(
          'flex items-center gap-4',
          booking.status === 'cancelled' && 'opacity-60'
        )}
        padding="sm"
      >
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{ backgroundColor: subjectInfo.bgColor }}
        >
          {subjectInfo.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold text-gray-800 truncate">
              {subjectInfo.name}
            </h4>
            <Badge variant={statusBadgeVariant[booking.status]} size="sm">
              {booking.status}
            </Badge>
          </div>
          <p className="text-sm text-gray-500">
            {getRelativeDay(booking.date)} · {formatTimeRange(booking.startTime, booking.endTime)}
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card
      className={cn(booking.status === 'cancelled' && 'opacity-60')}
      padding="md"
    >
      <div className="flex items-start gap-4">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
          style={{ backgroundColor: subjectInfo.bgColor }}
        >
          {subjectInfo.emoji}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h4 className="font-bold text-lg text-gray-800">{subjectInfo.name}</h4>
            <Badge variant={statusBadgeVariant[booking.status]}>
              {booking.status}
            </Badge>
          </div>
          <div className="space-y-1 text-sm text-gray-600">
            <p className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formatDate(booking.date)}
            </p>
            <p className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {formatTimeRange(booking.startTime, booking.endTime)}
            </p>
            <p className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {booking.childName}
            </p>
          </div>
          {booking.status === 'upcoming' && (onCancel || onReschedule) && (
            <div className="flex gap-2 mt-4">
              {onReschedule && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onReschedule(booking.id)}
                >
                  Reschedule
                </Button>
              )}
              {onCancel && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onCancel(booking.id)}
                  className="text-red-500 hover:bg-red-50"
                >
                  Cancel
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};
