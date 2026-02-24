'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@/components/auth';
import { StatsCard, QuickBookButton, UpcomingSessionCard } from '@/components/dashboard';
import { subjects, colors } from '@/data/constants';
import { getDashboardStats, getNextUpcomingBooking, updateBookingStatuses } from '@/utils/storage';
import { Booking, DashboardStats } from '@/types';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading, isAuthenticated } = useAuthContext();
  const [stats, setStats] = useState<DashboardStats>({ totalBooked: 0, completed: 0, upcoming: 0 });
  const [nextBooking, setNextBooking] = useState<Booking | undefined>(undefined);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  useEffect(() => {
    if (user) {
      // Update booking statuses (mark past bookings as completed)
      updateBookingStatuses();
      // Fetch stats and next booking
      setStats(getDashboardStats(user.id));
      setNextBooking(getNextUpcomingBooking(user.id));
    }
  }, [user]);

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="min-h-[calc(100vh-200px)] py-8 px-4 sm:px-6 lg:px-8 gradient-hero">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Hi, {user.child.name}!
            <span className="ml-2 animate-bounce-gentle inline-block">👋</span>
          </h1>
          <p className="text-gray-600">
            Ready for another learning adventure? Let's make today amazing!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Left Column - Stats & Quick Book */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatsCard
                title="Total Booked"
                value={stats.totalBooked}
                icon="📚"
                color={colors.lavenderDark}
                bgColor={colors.lavender}
              />
              <StatsCard
                title="Completed"
                value={stats.completed}
                icon="✅"
                color={colors.mintDark}
                bgColor={colors.mint}
              />
              <StatsCard
                title="Upcoming"
                value={stats.upcoming}
                icon="🗓️"
                color={colors.skyBlueDark}
                bgColor={colors.skyBlue}
              />
            </div>

            {/* Quick Book Section */}
            <div className="animate-slide-up stagger-2">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span>⚡</span> Quick Book
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {subjects.map((subject) => (
                  <QuickBookButton key={subject.id} subject={subject} />
                ))}
              </div>
            </div>

            {/* Tips Card */}
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-3xl p-6 border-2 border-yellow-100 animate-slide-up stagger-3">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-yellow-200 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
                  💡
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">Learning Tip of the Day</h3>
                  <p className="text-gray-600 text-sm">
                    Studies show that short, focused learning sessions are more effective than long ones.
                    Our 30-minute sessions are designed to keep young minds engaged and motivated!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Upcoming Session */}
          <div className="animate-slide-in-right">
            <UpcomingSessionCard booking={nextBooking} />
          </div>
        </div>
      </div>
    </div>
  );
}
