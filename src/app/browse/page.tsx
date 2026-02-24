'use client';

import { useEffect, useState, useMemo, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthContext } from '@/components/auth';
import { Card, CardTitle, Button, Select } from '@/components/ui';
import { SubjectCard, DatePicker, TimeSlotPicker, BookingConfirmation } from '@/components/booking';
import { subjects, grades, defaultTimeSlots } from '@/data/constants';
import { Subject, GradeLevel } from '@/types';
import { saveBooking, generateId, isTimeSlotBooked } from '@/utils/storage';

function BrowseContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isLoading, isAuthenticated } = useAuthContext();

  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isBooking, setIsBooking] = useState(false);

  // Get subject from URL query param
  useEffect(() => {
    const subjectParam = searchParams.get('subject') as Subject | null;
    if (subjectParam && subjects.find((s) => s.id === subjectParam)) {
      setSelectedSubject(subjectParam);
    }
  }, [searchParams]);

  // Set default grade from user's child
  useEffect(() => {
    if (user && !selectedGrade) {
      setSelectedGrade(user.child.gradeLevel);
    }
  }, [user, selectedGrade]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  // Calculate available time slots based on existing bookings
  const availableTimeSlots = useMemo(() => {
    if (!selectedDate || !selectedSubject) {
      return defaultTimeSlots.map((slot) => ({
        ...slot,
        available: true,
      }));
    }

    return defaultTimeSlots.map((slot) => ({
      ...slot,
      available: !isTimeSlotBooked(selectedDate, slot.start, selectedSubject),
    }));
  }, [selectedDate, selectedSubject]);

  const handleConfirmBooking = async () => {
    if (!user || !selectedSubject || !selectedGrade || !selectedDate || !selectedTime) {
      return;
    }

    setIsBooking(true);

    // Find the end time for the selected slot
    const slot = defaultTimeSlots.find((s) => s.start === selectedTime);
    if (!slot) {
      setIsBooking(false);
      return;
    }

    // Create the booking
    saveBooking({
      id: generateId(),
      userId: user.id,
      subject: selectedSubject,
      gradeLevel: selectedGrade,
      date: selectedDate,
      startTime: selectedTime,
      endTime: slot.end,
      status: 'upcoming',
      childName: user.child.name,
      createdAt: new Date().toISOString(),
    });

    // Simulate a small delay for better UX
    await new Promise((resolve) => setTimeout(resolve, 500));

    setIsBooking(false);
    setShowConfirmation(false);

    // Redirect to bookings page
    router.push('/bookings?success=true');
  };

  const canProceed = selectedSubject && selectedGrade && selectedDate && selectedTime;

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
        <div className="mb-8 animate-slide-up">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Book a Session
            <span className="ml-2">📚</span>
          </h1>
          <p className="text-gray-600">
            Choose a subject, pick a date and time, and you're all set!
          </p>
        </div>

        <div className="space-y-8">
          {/* Step 1: Choose Subject */}
          <Card padding="lg" className="animate-slide-up stagger-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center text-white font-bold">
                1
              </div>
              <CardTitle>Choose a Subject</CardTitle>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {subjects.map((subject) => (
                <SubjectCard
                  key={subject.id}
                  subject={subject}
                  selected={selectedSubject === subject.id}
                  onClick={() => setSelectedSubject(subject.id)}
                  size="md"
                />
              ))}
            </div>
          </Card>

          {/* Step 2: Select Grade */}
          <Card padding="lg" className="animate-slide-up stagger-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center text-white font-bold">
                2
              </div>
              <CardTitle>Select Grade Level</CardTitle>
            </div>
            <Select
              options={grades.map((g) => ({
                value: g.id,
                label: `${g.name} - ${g.description}`,
              }))}
              value={selectedGrade || ''}
              onChange={(e) => setSelectedGrade(e.target.value as GradeLevel)}
              placeholder="Select a grade level"
            />
          </Card>

          {/* Step 3: Pick a Date */}
          <Card padding="lg" className="animate-slide-up stagger-3">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center text-white font-bold">
                3
              </div>
              <CardTitle>Pick a Date</CardTitle>
            </div>
            <DatePicker
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              daysToShow={14}
            />
          </Card>

          {/* Step 4: Choose Time Slot */}
          <Card padding="lg" className="animate-slide-up stagger-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center text-white font-bold">
                4
              </div>
              <CardTitle>Choose a Time Slot</CardTitle>
            </div>
            {selectedDate ? (
              <TimeSlotPicker
                timeSlots={availableTimeSlots}
                selectedSlot={selectedTime}
                onSelectSlot={setSelectedTime}
              />
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>Please select a date first to see available time slots</p>
              </div>
            )}
          </Card>

          {/* Book Button */}
          <div className="flex justify-end animate-slide-up stagger-5">
            <Button
              size="lg"
              disabled={!canProceed}
              onClick={() => setShowConfirmation(true)}
              className="w-full sm:w-auto"
            >
              Review & Book Session
            </Button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {selectedSubject && selectedGrade && selectedDate && selectedTime && (
        <BookingConfirmation
          isOpen={showConfirmation}
          onClose={() => setShowConfirmation(false)}
          onConfirm={handleConfirmBooking}
          subject={selectedSubject}
          gradeLevel={selectedGrade}
          date={selectedDate}
          startTime={selectedTime}
          endTime={defaultTimeSlots.find((s) => s.start === selectedTime)?.end || ''}
          childName={user.child.name}
          isLoading={isBooking}
        />
      )}
    </div>
  );
}

export default function BrowsePage() {
  return (
    <Suspense fallback={
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    }>
      <BrowseContent />
    </Suspense>
  );
}
