import { SubjectInfo, GradeInfo, GradeLevel, Subject } from '@/types';

// Pastel color palette
export const colors = {
  lavender: '#E8D5F2',
  lavenderDark: '#C9A8E0',
  mint: '#C5E8D5',
  mintDark: '#8FD4B4',
  pink: '#F8D5DD',
  pinkDark: '#F0A8B8',
  yellow: '#FEF3C7',
  yellowDark: '#FCD34D',
  skyBlue: '#D5E8F8',
  skyBlueDark: '#93C5FD',
  white: '#FFFFFF',
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
};

export const subjects: SubjectInfo[] = [
  {
    id: 'english',
    name: 'English',
    emoji: '📚',
    color: colors.lavenderDark,
    bgColor: colors.lavender,
  },
  {
    id: 'maths',
    name: 'Maths',
    emoji: '🔢',
    color: colors.mintDark,
    bgColor: colors.mint,
  },
  {
    id: 'science',
    name: 'Science',
    emoji: '🔬',
    color: colors.skyBlueDark,
    bgColor: colors.skyBlue,
  },
];

export const grades: GradeInfo[] = [
  { id: 'Gr000', name: 'Gr000', description: 'Baby class' },
  { id: 'Gr00', name: 'Gr00', description: 'Pre-school' },
  { id: 'Gr0', name: 'Gr0', description: 'Reception' },
  { id: 'Gr1', name: 'Gr1', description: 'Grade 1' },
  { id: 'Gr2', name: 'Gr2', description: 'Grade 2' },
  { id: 'Gr3', name: 'Gr3', description: 'Grade 3' },
];

export const getSubjectInfo = (subject: Subject): SubjectInfo => {
  return subjects.find((s) => s.id === subject) || subjects[0];
};

export const getGradeInfo = (grade: GradeLevel): GradeInfo => {
  return grades.find((g) => g.id === grade) || grades[0];
};

// Available time slots (30-minute sessions)
export const defaultTimeSlots = [
  { start: '09:00', end: '09:30' },
  { start: '09:30', end: '10:00' },
  { start: '10:00', end: '10:30' },
  { start: '10:30', end: '11:00' },
  { start: '11:00', end: '11:30' },
  { start: '11:30', end: '12:00' },
  { start: '14:00', end: '14:30' },
  { start: '14:30', end: '15:00' },
  { start: '15:00', end: '15:30' },
  { start: '15:30', end: '16:00' },
  { start: '16:00', end: '16:30' },
  { start: '16:30', end: '17:00' },
];

export const testimonials = [
  {
    id: 1,
    name: 'Sarah M.',
    role: 'Parent of Gr1 student',
    content: 'Alphabex has made learning so fun for my daughter! She looks forward to every session.',
    avatar: '👩',
  },
  {
    id: 2,
    name: 'James K.',
    role: 'Parent of Gr00 student',
    content: 'The tutors are patient and engaging. My son has improved so much in just a few weeks!',
    avatar: '👨',
  },
  {
    id: 3,
    name: 'Emily R.',
    role: 'Parent of Gr2 student',
    content: 'Booking sessions is so easy, and the flexibility works perfectly with our busy schedule.',
    avatar: '👩‍🦰',
  },
];
