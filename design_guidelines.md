# Design Guidelines: University Lecture Management System

## Design Approach

**Selected Approach:** Design System (Material Design + Educational Platform Best Practices)

**Justification:** This is a utility-focused educational application requiring clarity, accessibility, and efficient information architecture. The design should prioritize usability over aesthetic flourishes while maintaining a professional, trustworthy appearance suitable for academic use.

**Key Design Principles:**
- Clarity and readability for extended study sessions
- Clear visual hierarchy for role-based features
- Calm, focused environment minimizing distractions
- Professional academic aesthetic

---

## Color Palette

### Light Mode
- **Primary:** 220 90% 56% (Academic blue - trust and focus)
- **Primary Hover:** 220 90% 48%
- **Background:** 0 0% 98% (Soft white)
- **Surface:** 0 0% 100% (Pure white for cards)
- **Text Primary:** 220 20% 20%
- **Text Secondary:** 220 15% 45%
- **Border:** 220 15% 88%
- **Success:** 140 70% 45% (For professor actions)
- **Danger:** 0 70% 55%

### Dark Mode
- **Primary:** 220 80% 65%
- **Primary Hover:** 220 80% 58%
- **Background:** 220 18% 12%
- **Surface:** 220 16% 16%
- **Text Primary:** 220 10% 95%
- **Text Secondary:** 220 10% 65%
- **Border:** 220 12% 24%
- **Success:** 140 60% 55%
- **Danger:** 0 65% 60%

---

## Typography

**Font Families:**
- **Primary:** 'Inter', system-ui, sans-serif (clean, professional, excellent readability)
- **Headings:** 'Inter', weight 600-700
- **Body:** 'Inter', weight 400-500

**Type Scale:**
- **H1 (Page Titles):** text-3xl md:text-4xl, font-semibold
- **H2 (Section Headers):** text-2xl md:text-3xl, font-semibold
- **H3 (Card Titles):** text-xl, font-semibold
- **Body:** text-base, font-normal
- **Small/Captions:** text-sm, text-secondary
- **Buttons:** text-sm md:text-base, font-medium

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Tight spacing: p-2, gap-2 (compact lists)
- Standard spacing: p-4, gap-4 (cards, forms)
- Generous spacing: p-8, gap-8 (page sections)
- Section breaks: py-12 or py-16

**Container Strategy:**
- Welcome screen: Full viewport centering
- Auth pages: max-w-md centered
- Main app: max-w-7xl with px-4 md:px-6 lg:px-8
- Lecture cards: max-w-6xl grid layout

---

## Component Library

### Welcome Screen
- Full-height centered layout (min-h-screen)
- Large welcoming text: text-2xl md:text-3xl, center-aligned
- Supervisor attribution at bottom: absolute positioning, text-sm, subtle opacity
- Smooth fade-in animation on load (0.5s)
- Fade-out transition before redirect (0.3s)

### Navigation Bar
- Sticky top navigation: bg-surface with border-b
- Logo/title on left: "University Lectures" with book icon
- Navigation links center or right: Login/Signup or Dashboard/Logout
- User role badge for professors: small pill with "Professor" label
- Height: h-16, padding px-4 md:px-6

### Authentication Forms (Login/Signup)
- Centered card: max-w-md, rounded-lg, shadow-lg
- Form spacing: space-y-4 for inputs
- Input fields: h-12, px-4, rounded-md, border with focus:ring-2
- Labels: text-sm, font-medium, mb-1.5
- Submit button: w-full, h-12, rounded-md, primary color
- Toggle link: text-center, text-sm, "Don't have an account? Sign up"
- Error messages: text-danger, text-sm, mt-1

### Lecture List View
- Grid layout: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Each lecture card:
  - Rounded-lg, overflow-hidden, shadow-md, hover:shadow-lg transition
  - Image section: aspect-video, object-cover
  - Content section: p-4, space-y-3
  - Audio player: custom controls, w-full, rounded
  - Professor controls: flex gap-2, Edit/Delete buttons (icon + text)

### Lecture Card Components
- **Image Display:** 
  - Top of card, full-width
  - aspect-video ratio (16:9)
  - bg-surface with subtle border if no image
  - Placeholder icon if no image provided
  
- **Audio Player:**
  - Native HTML5 audio with custom styling
  - Controls: rounded, primary accent color
  - Full-width within card padding
  - Height: h-10

- **Action Buttons (Professor only):**
  - Small buttons: px-3 py-1.5, text-sm
  - Edit: primary color
  - Delete: danger color, requires confirmation
  - Icons from Heroicons (PencilIcon, TrashIcon)

### Add/Edit Lecture Modal
- Overlay: fixed inset-0, bg-black/50, backdrop-blur-sm
- Modal: max-w-2xl, rounded-lg, p-6, center-positioned
- Form elements: space-y-4
- File inputs: border-dashed, min-h-24, drag-and-drop zone styling
- File preview: small thumbnail with file name
- Action buttons: flex justify-end gap-3

### Empty States
- No lectures: center-aligned, py-16
- Icon: large educational icon (BookOpenIcon)
- Text: "No lectures available yet" + subtext
- Add button for professors: mt-4, primary button

---

## Images

**Implementation Strategy:**
- **Lecture Images:** User-uploaded, displayed as card headers
- **Welcome Screen Background:** Subtle academic pattern or gradient (optional decorative)
- **Empty State Icons:** Use Heroicons library
- **No hero image:** This is a utility application, not marketing

**Image Specifications:**
- Lecture images: aspect-video (16:9), max-width responsive
- File upload: Accept .jpg, .png, .webp
- Loading states: skeleton shimmer effect
- Fallback: soft gradient or icon placeholder

---

## Accessibility & Polish

- **Focus States:** ring-2 ring-primary ring-offset-2 on all interactive elements
- **Button States:** Subtle scale transform on hover (scale-105), reduced opacity on disabled
- **Loading States:** Spinner icons for async operations
- **Animations:** Minimal, purposeful (page transitions: 200ms, card hover: 150ms)
- **Responsive Breakpoints:** Mobile-first, md:768px, lg:1024px
- **Dark Mode:** Consistent across all form inputs, cards, and text fields