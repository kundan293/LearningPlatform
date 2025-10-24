# Design Guidelines: Blockchain E-Learning Platform

## Design Approach

**Reference-Based Strategy** drawing from:
- **OpenSea/Rarible**: NFT certificate display and card aesthetics
- **Udemy/Coursera**: Course marketplace patterns and learning dashboards
- **Rainbow Wallet/Uniswap**: Web3 connection flows and transaction states

**Core Principle**: Blend familiar e-learning UX with modern Web3 visual language—trustworthy yet innovative, accessible yet tech-forward.

---

## Typography

**Font Stack** (Google Fonts):
- **Primary**: Inter (400, 500, 600, 700) - UI, body text, course descriptions
- **Display**: Space Grotesk (600, 700) - Headlines, hero text, NFT certificate names

**Hierarchy**:
- Hero Headlines: Space Grotesk Bold, text-5xl to text-6xl
- Section Headers: Space Grotesk Semibold, text-3xl to text-4xl  
- Card Titles: Inter Semibold, text-xl
- Body Text: Inter Regular, text-base
- Labels/Meta: Inter Medium, text-sm
- Buttons: Inter Semibold, text-base

---

## Layout System

**Spacing Units**: Tailwind classes using 2, 4, 6, 8, 12, 16, 20, 24 scale
- Component padding: p-6, p-8
- Section spacing: py-16, py-20, py-24
- Card gaps: gap-6, gap-8
- Button spacing: px-6 py-3

**Grid System**:
- Course Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Dashboard Stats: grid-cols-2 lg:grid-cols-4 gap-4
- Container: max-w-7xl mx-auto px-6

---

## Component Library

### Navigation
**Sticky Header** with wallet integration:
- Logo left, navigation center, wallet button right
- Navigation links: Home, Courses, Dashboard, My NFTs
- Wallet button shows: Connected address (truncated) + network indicator
- Mobile: Hamburger menu with slide-out drawer

### Hero Section
**Full-width immersive hero** (min-h-[600px]):
- Large background image: Futuristic classroom/learning environment with gradient overlay (purple-to-blue)
- Centered content with max-w-4xl
- Headline + subheadline + dual CTA (Browse Courses, Upload Course)
- Buttons with backdrop-blur-md bg-white/10 treatment
- Trust indicators below: "X Courses Available • Y Active Learners • Z NFTs Issued"

### Course Cards
**Rich, information-dense cards**:
- Course thumbnail image (aspect-ratio-video)
- Instructor avatar + name (absolute positioned, bottom-left overlay)
- Title, description preview (2 lines truncated)
- Price in ETH + token rewards badge
- Enrollment count + rating stars
- Enroll button or "View Course" for owned courses
- Subtle border, rounded-xl, hover:shadow-xl transition

### Wallet Connection Flow
**Modal-based onboarding**:
- Centered modal (max-w-md) with backdrop-blur
- MetaMask logo + "Connect Wallet" headline
- Network selection dropdown (Ethereum Mainnet, Polygon, Sepolia testnet)
- Large connect button
- Warning banner for unsupported networks
- Loading spinner during connection

### User Registration
**Role selection cards** (Teacher vs Student):
- Two large cards side-by-side on desktop
- Icon + role name + description + "Select" button
- After selection: Form fields (username, bio, profile picture upload)
- Form uses consistent input styling: border-2, rounded-lg, p-4, focus:ring-2

### Course Upload (Teachers)
**Multi-step wizard layout**:
- Progress stepper at top (Step 1/4 indicator)
- Steps: Course Details → Content Upload → Pricing → Review
- Large upload zone with drag-and-drop visual
- IPFS upload status with progress bar
- Preview panel on right side showing how course will appear
- Submit with transaction confirmation modal

### Dashboard
**Grid-based statistics + tables**:
- Top row: Stat cards (Total Earned, Courses Enrolled, NFTs Earned, Rewards Balance)
- Each stat card: Large number, label, icon, trend indicator
- Tables: Course enrollment list with columns (Course, Progress, Instructor, Action)
- Progress bars for course completion (h-2 rounded-full)
- Filter/search bar above tables

### NFT Certificate Display
**Gallery grid with modal detail view**:
- Masonry or uniform grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Certificate cards: NFT image preview, course name, issue date, certificate ID
- Card hover: Scale transform + shadow increase
- Click opens modal: Full certificate display, metadata (issuer, date, blockchain link)
- Download/Share buttons in modal
- Animated checkmark/seal for verification status

### Transaction States
**Toast notifications** (top-right corner):
- Pending: Blue background, spinner icon, "Transaction pending..."
- Success: Green background, checkmark icon, "Transaction confirmed!"
- Error: Red background, alert icon, "Transaction failed. Try again."
- Auto-dismiss after 5 seconds
- Include transaction hash link to block explorer

### Forms & Inputs
**Consistent input treatment**:
- All inputs: border-2 border-gray-300, rounded-lg, p-4, text-base
- Focus state: ring-2 ring-blue-500, border-blue-500
- Labels: text-sm font-medium mb-2
- Error state: border-red-500, text-red-600 helper text
- File uploads: Dashed border, centered upload icon + text

---

## Images

**Hero Section**: Full-width background image of modern digital learning environment—students with laptops in a tech-forward space, subtle blockchain/network visualizations overlaid. Gradient overlay (from purple-600/70 to blue-600/70).

**Course Thumbnails**: Generic placeholders showing course topics (coding, design, blockchain concepts). Use service like `ui-avatars.com` for instructor avatars with initials.

**NFT Certificates**: Formal certificate design with border decorations, platform logo, achievement seal. Can use generated designs with course name, student name, completion date overlaid on elegant template.

**Dashboard**: Background pattern of subtle blockchain network visualization (faded nodes and connections) in the page background.

---

## Animations

**Minimal, purposeful motion**:
- Card hover: `transition-all duration-300 hover:scale-105 hover:shadow-2xl`
- Button interactions: Built-in button component states
- Page transitions: Fade-in on route change (opacity 0 to 1, 200ms)
- Modal entrance: Scale from 95% to 100% with fade
- Loading spinners: CSS rotate animation for transaction states

**No scroll-triggered animations** or complex choreography—keep focus on functionality and Web3 interactions.

---

## Accessibility

- All interactive elements have focus states with ring-2 treatment
- Color contrast ratios meet WCAG AA standards
- Form labels properly associated with inputs
- Wallet connection states announced to screen readers
- Keyboard navigation supported throughout
- Transaction status changes communicated via aria-live regions