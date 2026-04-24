# Plan: First Referral Hospital Lau Website

## 1. Theme & Styling Setup
- Configure `index.css` with custom tokens:
  - `--background`: #0a0a0a (Deep Black)
  - `--primary`: #FFD700 (Neon Yellow)
  - `--accent`: #FFD700
  - CSS animations for "glow" and "pulse" effects.
- Ensure Tailwind classes leverage these variables.

## 2. Reusable UI Components
- **Navbar**: Responsive, glassmorphism background, neon yellow links.
- **GlowingButton**: Custom button with hover glow and pulse animations.
- **GlassCard**: Translucent background with backdrop blur and neon yellow border.
- **SectionHeader**: Centered or left-aligned with a neon yellow accent bar.

## 3. Page Sections Implementation (src/App.tsx & Sub-components)
- **Loading Screen**: Animated heartbeat pulse line transition.
- **Hero**: 
  - 3D hospital image (`hospital_hero.webp`).
  - Animated pulse line background.
  - CTAs for Appointment and Emergency.
- **About Us**:
  - Doctor portrait image (`doctor_portrait.webp`).
  - Mission and Core Values with glowing bullet points.
- **Services**:
  - Grid of 6 services (Outpatient, Emergency, Maternal, Lab, Pharmacy, HIV Care).
  - Each service in a GlassCard with a glowing icon.
- **Departments**:
  - Clean layout showing the 6 main units.
- **Why Choose Us**:
  - Highlighted benefits with neon icons.
- **Appointment Form**:
  - Full Name, Phone, Email, Department, Date.
  - Integration with `sonner` for success notification.
- **Testimonials**:
  - Animated carousel or grid of patient feedback.
- **News & Articles**:
  - Three detailed articles with "Read More" functionality.
- **Contact & Footer**:
  - Location, Phone, Email.
  - Social media icons and quick links.

## 4. Extra Features
- **Live Chat**: A floating action button that opens a simple chat box.
- **Patient Portal**: A simulation modal for "Login".
- **Online Consultation**: A section or modal for remote health services.

## 5. Final Polish
- Ensure mobile responsiveness.
- Add framer-motion `whileInView` animations for all sections.
- Validate build and fix any TypeScript errors.