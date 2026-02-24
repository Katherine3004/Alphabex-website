'use client';

import { Subject, GradeLevel } from '@/types';
import { getSubjectInfo, getGradeInfo } from '@/data/constants';
import { formatDate, formatTimeRange } from '@/utils/helpers';
import { Modal, Button } from '@/components/ui';

interface BookingConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  subject: Subject;
  gradeLevel: GradeLevel;
  date: string;
  startTime: string;
  endTime: string;
  childName: string;
  isLoading?: boolean;
}

export const BookingConfirmation = ({
  isOpen,
  onClose,
  onConfirm,
  subject,
  gradeLevel,
  date,
  startTime,
  endTime,
  childName,
  isLoading = false,
}: BookingConfirmationProps) => {
  const subjectInfo = getSubjectInfo(subject);
  const gradeInfo = getGradeInfo(gradeLevel);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirm Your Booking">
      <div className="space-y-6">
        {/* Success Icon */}
        <div className="flex justify-center">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-4xl"
            style={{ backgroundColor: subjectInfo.bgColor }}
          >
            {subjectInfo.emoji}
          </div>
        </div>

        {/* Booking Details */}
        <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm">Subject</span>
            <span className="font-semibold text-gray-800">
              {subjectInfo.emoji} {subjectInfo.name}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm">Grade</span>
            <span className="font-semibold text-gray-800">
              {gradeInfo.name} ({gradeInfo.description})
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm">Student</span>
            <span className="font-semibold text-gray-800">{childName}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm">Date</span>
            <span className="font-semibold text-gray-800">{formatDate(date)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm">Time</span>
            <span className="font-semibold text-gray-800">
              {formatTimeRange(startTime, endTime)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm">Duration</span>
            <span className="font-semibold text-gray-800">30 minutes</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button onClick={onConfirm} isLoading={isLoading} className="flex-1">
            Confirm Booking
          </Button>
        </div>
      </div>
    </Modal>
  );
};
