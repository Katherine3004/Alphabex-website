import { User, Booking, BookingStatus } from '@/types';

const USERS_KEY = 'alphabex_users';
const CURRENT_USER_KEY = 'alphabex_current_user';
const BOOKINGS_KEY = 'alphabex_bookings';

// Helper to check if we're in browser
const isBrowser = typeof window !== 'undefined';

// Generate unique ID
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// User functions
export const getUsers = (): User[] => {
  if (!isBrowser) return [];
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const saveUser = (user: User): void => {
  if (!isBrowser) return;
  const users = getUsers();
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const updateUser = (updatedUser: User): void => {
  if (!isBrowser) return;
  const users = getUsers();
  const index = users.findIndex((u) => u.id === updatedUser.id);
  if (index !== -1) {
    users[index] = updatedUser;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    // Also update current user if it's the same
    const currentUser = getCurrentUser();
    if (currentUser?.id === updatedUser.id) {
      setCurrentUser(updatedUser);
    }
  }
};

export const findUserByEmail = (email: string): User | undefined => {
  const users = getUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
};

export const authenticateUser = (email: string, password: string): User | null => {
  const user = findUserByEmail(email);
  if (user && user.password === password) {
    return user;
  }
  return null;
};

// Current user session
export const getCurrentUser = (): User | null => {
  if (!isBrowser) return null;
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const setCurrentUser = (user: User | null): void => {
  if (!isBrowser) return;
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};

export const logout = (): void => {
  if (!isBrowser) return;
  localStorage.removeItem(CURRENT_USER_KEY);
};

// Booking functions
export const getBookings = (): Booking[] => {
  if (!isBrowser) return [];
  const bookings = localStorage.getItem(BOOKINGS_KEY);
  return bookings ? JSON.parse(bookings) : [];
};

export const getUserBookings = (userId: string): Booking[] => {
  const bookings = getBookings();
  return bookings.filter((b) => b.userId === userId);
};

export const saveBooking = (booking: Booking): void => {
  if (!isBrowser) return;
  const bookings = getBookings();
  bookings.push(booking);
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
};

export const updateBooking = (bookingId: string, updates: Partial<Booking>): void => {
  if (!isBrowser) return;
  const bookings = getBookings();
  const index = bookings.findIndex((b) => b.id === bookingId);
  if (index !== -1) {
    bookings[index] = { ...bookings[index], ...updates };
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  }
};

export const cancelBooking = (bookingId: string): void => {
  updateBooking(bookingId, { status: 'cancelled' });
};

export const getBookingById = (bookingId: string): Booking | undefined => {
  const bookings = getBookings();
  return bookings.find((b) => b.id === bookingId);
};

// Check if a time slot is booked
export const isTimeSlotBooked = (
  date: string,
  startTime: string,
  subject: string
): boolean => {
  const bookings = getBookings();
  return bookings.some(
    (b) =>
      b.date === date &&
      b.startTime === startTime &&
      b.subject === subject &&
      b.status !== 'cancelled'
  );
};

// Update booking statuses based on date
export const updateBookingStatuses = (): void => {
  if (!isBrowser) return;
  const bookings = getBookings();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let updated = false;
  bookings.forEach((booking) => {
    if (booking.status === 'upcoming') {
      const bookingDate = new Date(booking.date);
      bookingDate.setHours(0, 0, 0, 0);
      if (bookingDate < today) {
        booking.status = 'completed';
        updated = true;
      }
    }
  });

  if (updated) {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  }
};

// Get dashboard stats
export const getDashboardStats = (userId: string) => {
  const bookings = getUserBookings(userId);
  return {
    totalBooked: bookings.length,
    completed: bookings.filter((b) => b.status === 'completed').length,
    upcoming: bookings.filter((b) => b.status === 'upcoming').length,
  };
};

// Get next upcoming booking
export const getNextUpcomingBooking = (userId: string): Booking | undefined => {
  const bookings = getUserBookings(userId);
  const upcomingBookings = bookings
    .filter((b) => b.status === 'upcoming')
    .sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.startTime}`);
      const dateB = new Date(`${b.date}T${b.startTime}`);
      return dateA.getTime() - dateB.getTime();
    });
  return upcomingBookings[0];
};
