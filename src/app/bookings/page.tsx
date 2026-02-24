'use client';

import { useEffect, useState, useMemo, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuthContext } from '@/components/auth';
import { Card, CardTitle, Button, Input, Select, Modal } from '@/components/ui';
import { BookingCard } from '@/components/booking';
import { subjects } from '@/data/constants';
import { Booking, Subject } from '@/types';
import { getUserBookings, cancelBooking, updateBookingStatuses } from '@/utils/storage';

function BookingsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isLoading, isAuthenticated } = useAuthContext();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filterSubject, setFilterSubject] = useState<Subject | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  useEffect(() => {
    if (searchParams.get('success') === 'true') {
      setShowSuccess(true);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  useEffect(() => {
    if (user) {
      updateBookingStatuses();
      setBookings(getUserBookings(user.id));
    }
  }, [user]);

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      // Filter by subject
      if (filterSubject !== 'all' && booking.subject !== filterSubject) {
        return false;
      }
      // Filter by search query (searches in date)
      if (searchQuery && !booking.date.includes(searchQuery)) {
        return false;
      }
      return true;
    });
  }, [bookings, filterSubject, searchQuery]);

  const upcomingBookings = useMemo(() => {
    return filteredBookings
      .filter((b) => b.status === 'upcoming')
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [filteredBookings]);

  const pastBookings = useMemo(() => {
    return filteredBookings
      .filter((b) => b.status !== 'upcoming')
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [filteredBookings]);

  const handleCancel = (id: string) => {
    setCancellingId(id);
  };

  const confirmCancel = () => {
    if (cancellingId) {
      cancelBooking(cancellingId);
      if (user) {
        setBookings(getUserBookings(user.id));
      }
      setCancellingId(null);
    }
  };

  const handleReschedule = (id: string) => {
    const booking = bookings.find((b) => b.id === id);
    if (booking) {
      router.push(`/browse?subject=${booking.subject}`);
    }
  };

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
    <div className="min-h-[calc(100vh-200px)] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 animate-slide-up">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              My Bookings
              <span className="ml-2">📅</span>
            </h1>
            <p className="text-gray-600">
              Manage all your tutoring sessions in one place
            </p>
          </div>
          <Link href="/browse">
            <Button>Book New Session</Button>
          </Link>
        </div>

        {/* Filters */}
        <Card padding="md" className="mb-6 animate-slide-up stagger-1">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search by date (YYYY-MM-DD)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                }
              />
            </div>
            <div className="w-full sm:w-48">
              <Select
                options={[
                  { value: 'all', label: 'All Subjects' },
                  ...subjects.map((s) => ({
                    value: s.id,
                    label: `${s.emoji} ${s.name}`,
                  })),
                ]}
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value as Subject | 'all')}
              />
            </div>
          </div>
        </Card>

        {/* Bookings List */}
        {bookings.length === 0 ? (
          <Card padding="lg" className="text-center animate-slide-up stagger-2">
            <div className="py-12">
              <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-5xl">📚</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">No Bookings Yet</h2>
              <p className="text-gray-500 mb-6 max-w-md mx-auto">
                You haven't booked any sessions yet. Start your learning journey today!
              </p>
              <Link href="/browse">
                <Button size="lg">Book Your First Session</Button>
              </Link>
            </div>
          </Card>
        ) : (
          <div className="space-y-8">
            {/* Upcoming Bookings */}
            {upcomingBookings.length > 0 && (
              <div className="animate-slide-up stagger-2">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span>🗓️</span> Upcoming Sessions ({upcomingBookings.length})
                </h2>
                <div className="space-y-4">
                  {upcomingBookings.map((booking) => (
                    <BookingCard
                      key={booking.id}
                      booking={booking}
                      onCancel={handleCancel}
                      onReschedule={handleReschedule}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Past Bookings */}
            {pastBookings.length > 0 && (
              <div className="animate-slide-up stagger-3">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span>📜</span> Past Sessions ({pastBookings.length})
                </h2>
                <div className="space-y-4">
                  {pastBookings.map((booking) => (
                    <BookingCard key={booking.id} booking={booking} />
                  ))}
                </div>
              </div>
            )}

            {/* No results after filtering */}
            {filteredBookings.length === 0 && bookings.length > 0 && (
              <Card padding="lg" className="text-center">
                <p className="text-gray-500">No bookings match your filters</p>
              </Card>
            )}
          </div>
        )}
      </div>

      {/* Success Modal */}
      <Modal
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
        title="Booking Confirmed!"
      >
        <div className="text-center py-4">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-5xl">🎉</span>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Awesome!</h3>
          <p className="text-gray-600 mb-6">
            Your session has been booked successfully. Get ready for a fun learning experience!
          </p>
          <Button onClick={() => setShowSuccess(false)}>Got it!</Button>
        </div>
      </Modal>

      {/* Cancel Confirmation Modal */}
      <Modal
        isOpen={!!cancellingId}
        onClose={() => setCancellingId(null)}
        title="Cancel Booking?"
      >
        <div className="text-center py-4">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-5xl">😢</span>
          </div>
          <p className="text-gray-600 mb-6">
            Are you sure you want to cancel this session? This action cannot be undone.
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="outline" onClick={() => setCancellingId(null)}>
              Keep Session
            </Button>
            <Button
              onClick={confirmCancel}
              className="bg-red-500 hover:bg-red-600 hover:from-red-600 hover:to-red-600"
            >
              Yes, Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default function BookingsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    }>
      <BookingsContent />
    </Suspense>
  );
}
