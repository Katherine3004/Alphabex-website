# Alphabex - Lesson Booking Platform

## Project Overview

Alphabex is a lesson booking platform designed for young learners (Gr000 to Gr3). Parents/guardians can browse available tutoring sessions, book 30-minute sessions for their children across different subjects (English, Maths, Science), and manage their bookings.

**Target Audience:** Parents/guardians of children aged approximately 3-9 years old (Baby class through Grade 3)

**Core Features:**
- User registration and authentication (simulated with localStorage)
- Dashboard with session stats and quick-book functionality
- Browse and filter available sessions by subject and grade
- Date and time slot selection with booking confirmation
- Manage bookings (view, cancel, reschedule)
- User profile management

---

## Architecture Overview

### Tech Stack
- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **State Management:** React Context (AuthProvider)
- **Data Persistence:** localStorage (simulating a backend)
- **Fonts:** Nunito (Google Fonts)

### Folder Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with AuthProvider, Header, Footer
│   ├── page.tsx            # Landing page (/)
│   ├── login/
│   │   └── page.tsx        # Login page
│   ├── register/
│   │   └── page.tsx        # Registration page
│   ├── dashboard/
│   │   └── page.tsx        # User dashboard (protected)
│   ├── browse/
│   │   └── page.tsx        # Browse & book sessions (protected)
│   ├── bookings/
│   │   └── page.tsx        # My bookings list (protected)
│   ├── profile/
│   │   └── page.tsx        # User profile settings (protected)
│   └── globals.css         # Global styles, animations, CSS variables
│
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.tsx      # Primary button component
│   │   ├── Card.tsx        # Card container components
│   │   ├── Input.tsx       # Form input component
│   │   ├── Select.tsx      # Select dropdown component
│   │   ├── Badge.tsx       # Status badge component
│   │   ├── Modal.tsx       # Modal dialog component
│   │   └── index.ts        # Barrel export
│   │
│   ├── layout/             # Layout components
│   │   ├── Header.tsx      # Navigation header
│   │   ├── Footer.tsx      # Site footer
│   │   └── index.ts
│   │
│   ├── booking/            # Booking-specific components
│   │   ├── SubjectCard.tsx     # Subject selection card
│   │   ├── DatePicker.tsx      # Horizontal date picker
│   │   ├── TimeSlotPicker.tsx  # Time slot grid
│   │   ├── BookingCard.tsx     # Booking display card
│   │   ├── BookingConfirmation.tsx  # Confirmation modal
│   │   └── index.ts
│   │
│   ├── dashboard/          # Dashboard-specific components
│   │   ├── StatsCard.tsx       # Statistics display card
│   │   ├── QuickBookButton.tsx # Quick book subject button
│   │   ├── UpcomingSessionCard.tsx  # Next session card
│   │   └── index.ts
│   │
│   └── auth/               # Authentication components
│       ├── AuthProvider.tsx    # Auth context provider
│       └── index.ts
│
├── hooks/
│   └── useAuth.ts          # Authentication hook (standalone)
│
├── utils/
│   ├── storage.ts          # localStorage CRUD operations
│   ├── helpers.ts          # Date formatting, validation utilities
│   └── cn.ts               # Tailwind class merging utility
│
├── data/
│   └── constants.ts        # Static data (subjects, grades, colors)
│
└── types/
    └── index.ts            # TypeScript type definitions
```

### Component Hierarchy

```
RootLayout
├── AuthProvider (Context)
│   ├── Header
│   │   └── Navigation links (conditional on auth state)
│   ├── Main Content (page.tsx files)
│   └── Footer
```

### Data Flow

1. **Authentication Flow:**
   - User registers → data stored in localStorage (`alphabex_users`)
   - User logs in → credentials validated, session stored (`alphabex_current_user`)
   - AuthProvider context provides user state to all components

2. **Booking Flow:**
   - User selects subject → grade → date → time slot
   - Booking saved to localStorage (`alphabex_bookings`)
   - Dashboard and bookings page read from localStorage

---

## Colour Palette

All colors are defined in `src/data/constants.ts` and `src/app/globals.css`:

| Name | Hex | Usage |
|------|-----|-------|
| Lavender | `#E8D5F2` | English subject, primary backgrounds |
| Lavender Dark | `#C9A8E0` | English accent, primary highlights |
| Mint | `#C5E8D5` | Maths subject, success backgrounds |
| Mint Dark | `#8FD4B4` | Maths accent, completed status |
| Pink | `#F8D5DD` | Science subject, secondary backgrounds |
| Pink Dark | `#F0A8B8` | Science accent, cancel actions |
| Yellow | `#FEF3C7` | Warnings, tips |
| Yellow Dark | `#FCD34D` | Warning accent, stars |
| Sky Blue | `#D5E8F8` | Info backgrounds, upcoming status |
| Sky Blue Dark | `#93C5FD` | Info accent, links |

**Gradients:**
- Primary: `from-purple-400 to-pink-400` (buttons, accents)
- Hero: `from-white to-purple-50` (landing page backgrounds)
- Card: `from-white to-purple-50` (elevated cards)

---

## Typography

**Font Family:** Nunito (Google Fonts)
- Weights: 400 (regular), 500 (medium), 600 (semibold), 700 (bold), 800 (extrabold)

**Usage:**
- Headings: `font-bold` or `font-extrabold`
- Body: `font-medium` or default
- Labels: `font-semibold text-sm`
- Small text: `text-sm text-gray-500`

**Sizing:**
- H1: `text-3xl sm:text-4xl lg:text-6xl`
- H2: `text-3xl sm:text-4xl`
- H3: `text-xl`
- Body: `text-base`
- Small: `text-sm`

---

## Naming Conventions

### Components
- PascalCase for component files and exports: `SubjectCard.tsx`, `export const SubjectCard`
- Barrel exports via `index.ts` in each component folder
- Props interface: `[ComponentName]Props`

### Files
- kebab-case for utility files: `storage.ts`, `helpers.ts`
- PascalCase for component files: `Button.tsx`, `BookingCard.tsx`

### CSS Classes
- Tailwind utility classes throughout
- Custom classes in `globals.css` use kebab-case: `gradient-hero`, `animate-slide-up`
- CSS variables: `--color-name` format

### Types
- PascalCase for types/interfaces: `User`, `Booking`, `Subject`
- Suffix with `Info` for metadata types: `SubjectInfo`, `GradeInfo`
- Suffix with `Props` for component props: `ButtonProps`

---

## Routing & Navigation

**App Router Structure:**
| Route | Component | Auth Required | Description |
|-------|-----------|---------------|-------------|
| `/` | `page.tsx` | No | Landing page |
| `/login` | `login/page.tsx` | No | Login form |
| `/register` | `register/page.tsx` | No | Registration form |
| `/dashboard` | `dashboard/page.tsx` | Yes | User dashboard |
| `/browse` | `browse/page.tsx` | Yes | Session booking |
| `/bookings` | `bookings/page.tsx` | Yes | My bookings |
| `/profile` | `profile/page.tsx` | Yes | Profile settings |

**Query Parameters:**
- `/browse?subject=english` - Pre-select subject
- `/bookings?success=true` - Show success modal

**Navigation:**
- Header navigation adapts based on authentication state
- Protected routes redirect to `/login` if not authenticated
- Successful login/register redirects to `/dashboard`

---

## Data Models

### User
```typescript
interface User {
  id: string;
  email: string;
  password: string;
  parentName: string;
  child: {
    name: string;
    gradeLevel: GradeLevel;
    preferredSubjects: Subject[];
  };
  createdAt: string;
}
```

### Booking
```typescript
interface Booking {
  id: string;
  userId: string;
  subject: Subject;        // 'english' | 'maths' | 'science'
  gradeLevel: GradeLevel;  // 'Gr000' | 'Gr00' | 'Gr0' | 'Gr1' | 'Gr2' | 'Gr3'
  date: string;            // 'YYYY-MM-DD' format
  startTime: string;       // 'HH:MM' format
  endTime: string;         // 'HH:MM' format
  status: BookingStatus;   // 'upcoming' | 'completed' | 'cancelled'
  childName: string;
  createdAt: string;
}
```

### localStorage Keys
- `alphabex_users` - Array of all registered users
- `alphabex_current_user` - Currently logged-in user object
- `alphabex_bookings` - Array of all bookings

---

## Extending the Project

### Adding New Subjects

1. **Update types** (`src/types/index.ts`):
   ```typescript
   export type Subject = 'english' | 'maths' | 'science' | 'art';
   ```

2. **Add subject info** (`src/data/constants.ts`):
   ```typescript
   {
     id: 'art',
     name: 'Art',
     emoji: '🎨',
     color: colors.pinkDark,
     bgColor: colors.pink,
   }
   ```

3. Components will automatically include the new subject.

### Connecting a Real Backend

1. **Create API routes** in `src/app/api/`:
   ```
   api/
   ├── auth/
   │   ├── login/route.ts
   │   └── register/route.ts
   ├── bookings/
   │   ├── route.ts
   │   └── [id]/route.ts
   └── users/
       └── [id]/route.ts
   ```

2. **Replace localStorage calls** in `src/utils/storage.ts` with fetch calls:
   ```typescript
   export const getBookings = async () => {
     const res = await fetch('/api/bookings');
     return res.json();
   };
   ```

3. **Update hooks** to use async/await and handle loading states.

### Adding Authentication with NextAuth

1. Install NextAuth:
   ```bash
   npm install next-auth
   ```

2. Create auth configuration:
   ```typescript
   // src/app/api/auth/[...nextauth]/route.ts
   import NextAuth from 'next-auth';
   import CredentialsProvider from 'next-auth/providers/credentials';
   ```

3. Replace `AuthProvider` with NextAuth's `SessionProvider`.

4. Update protected routes to use NextAuth's `useSession` hook.

### Adding Payment Integration

1. Install Stripe:
   ```bash
   npm install @stripe/stripe-js @stripe/react-stripe-js
   ```

2. Create checkout components in `src/components/payment/`:
   - `CheckoutForm.tsx`
   - `PaymentProvider.tsx`

3. Add payment step to booking flow in `browse/page.tsx`.

4. Create webhook handler: `src/app/api/webhooks/stripe/route.ts`

### Adding Real-time Features

1. Install Pusher or Socket.io:
   ```bash
   npm install pusher-js
   ```

2. Add real-time updates for:
   - Booking confirmations
   - Session reminders
   - Availability changes

---

## Known Limitations & TODOs

### Current Limitations
- [ ] No actual backend - all data in localStorage
- [ ] No password hashing (passwords stored as plain text)
- [ ] No email verification
- [ ] No password reset functionality
- [ ] Sessions auto-complete based on date only (not time)
- [ ] No tutor assignment system
- [ ] No payment processing
- [ ] No notification system

### Recommended Improvements
- [ ] Add form validation library (react-hook-form + zod)
- [ ] Add loading skeletons for better UX
- [ ] Implement proper error boundaries
- [ ] Add unit tests (Jest + React Testing Library)
- [ ] Add E2E tests (Playwright or Cypress)
- [ ] Add accessibility improvements (ARIA labels, keyboard navigation)
- [ ] Add internationalization (i18n)
- [ ] Implement recurring session booking
- [ ] Add calendar sync (Google Calendar, iCal)
- [ ] Add session notes/feedback system
- [ ] Implement waitlist for fully booked slots

### Performance Optimizations
- [ ] Add image optimization for illustrations
- [ ] Implement route prefetching
- [ ] Add service worker for offline support
- [ ] Optimize bundle size with dynamic imports

---

## Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

---

## Environment Variables (for future backend integration)

```env
# Database
DATABASE_URL=

# NextAuth
NEXTAUTH_URL=
NEXTAUTH_SECRET=

# Stripe
STRIPE_PUBLIC_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# Email
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
```

---

## File Dependencies Map

```
layout.tsx
├── imports: AuthProvider, Header, Footer, globals.css
│
page.tsx (landing)
├── imports: Button, Card, subjects, testimonials, grades
│
login/page.tsx
├── imports: useAuthContext, Card, Button, Input
│
register/page.tsx
├── imports: useAuthContext, Card, Button, Input, Select, grades
│
dashboard/page.tsx
├── imports: useAuthContext, StatsCard, QuickBookButton, UpcomingSessionCard
├── imports: subjects, colors, storage utils
│
browse/page.tsx
├── imports: useAuthContext, Card, Button, Select
├── imports: SubjectCard, DatePicker, TimeSlotPicker, BookingConfirmation
├── imports: subjects, grades, defaultTimeSlots, storage utils
│
bookings/page.tsx
├── imports: useAuthContext, Card, Button, Input, Select, Modal
├── imports: BookingCard, subjects, storage utils
│
profile/page.tsx
├── imports: useAuthContext, Card, Button, Input, Select, Badge
├── imports: SubjectCard, subjects, grades
```
