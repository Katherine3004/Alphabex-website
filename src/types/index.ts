// Subject types
export type Subject = 'english' | 'maths' | 'science';

// Grade level types
export type GradeLevel = 'Gr000' | 'Gr00' | 'Gr0' | 'Gr1' | 'Gr2' | 'Gr3';

// User types
export interface Child {
  name: string;
  gradeLevel: GradeLevel;
  preferredSubjects: Subject[];
}

export interface User {
  id: string;
  email: string;
  password: string; // In production, this would be hashed
  parentName: string;
  child: Child;
  createdAt: string;
}

// Booking types
export type BookingStatus = 'upcoming' | 'completed' | 'cancelled';

export interface TimeSlot {
  id: string;
  startTime: string; // HH:MM format
  endTime: string; // HH:MM format
  available: boolean;
}

export interface Booking {
  id: string;
  userId: string;
  subject: Subject;
  gradeLevel: GradeLevel;
  date: string; // YYYY-MM-DD format
  startTime: string; // HH:MM format
  endTime: string; // HH:MM format
  status: BookingStatus;
  childName: string;
  createdAt: string;
}

// Session availability
export interface AvailableSession {
  id: string;
  subject: Subject;
  gradeLevel: GradeLevel;
  date: string;
  timeSlots: TimeSlot[];
}

// UI Helper types
export interface SubjectInfo {
  id: Subject;
  name: string;
  emoji: string;
  color: string;
  bgColor: string;
}

export interface GradeInfo {
  id: GradeLevel;
  name: string;
  description: string;
}

// Dashboard stats
export interface DashboardStats {
  totalBooked: number;
  completed: number;
  upcoming: number;
}
