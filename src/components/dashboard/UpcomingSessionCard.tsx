'use client';

import Link from 'next/link';
import { Booking } from '@/types';
import { getSubjectInfo } from '@/data/constants';
import { formatDate, formatTimeRange, getRelativeDay } from '@/utils/helpers';
import { Card, Button } from '@/components/ui';

interface UpcomingSessionCardProps {
  booking: Booking | undefined;
}

export const UpcomingSessionCard = ({ booking }: UpcomingSessionCardProps) => {
  if (!booking) {
    return (
      <Card variant="gradient" padding="lg">
        <div className="text-center py-8">
          <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">📅</span>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">No Upcoming Sessions</h3>
          <p className="text-gray-500 mb-6">
            Book your first session and start learning!
          </p>
          <Link href="/browse">
            <Button>Book a Session</Button>
          </Link>
        </div>
      </Card>
    );
  }

  const subjectInfo = getSubjectInfo(booking.subject);

  return (
    <Card variant="gradient" padding="lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800">Next Session</h3>
        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
          {getRelativeDay(booking.date)}
        </span>
      </div>
      <div className="flex items-center gap-4">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
          style={{ backgroundColor: subjectInfo.bgColor }}
        >
          {subjectInfo.emoji}
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-xl text-gray-800">{subjectInfo.name}</h4>
          <p className="text-gray-500">
            {formatDate(booking.date)}
          </p>
          <p className="text-purple-600 font-semibold">
            {formatTimeRange(booking.startTime, booking.endTime)}
          </p>
        </div>
      </div>
      <div className="mt-6 flex gap-3">
        <Link href="/bookings" className="flex-1">
          <Button variant="outline" className="w-full">
            View All Bookings
          </Button>
        </Link>
        <Link href="/browse" className="flex-1">
          <Button className="w-full">Book Another</Button>
        </Link>
      </div>
    </Card>
  );
};
