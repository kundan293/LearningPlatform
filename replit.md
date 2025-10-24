# BlockLearn - Decentralized E-Learning Platform

## Overview
BlockLearn is a blockchain-based decentralized e-learning platform built with React.js, Ethers.js, and Express.js. The platform enables teachers to upload courses, students to enroll and learn, and everyone to earn NFT certificates and token rewards upon course completion.

## Tech Stack
- **Frontend**: React.js, TypeScript, Tailwind CSS, Shadcn UI
- **Web3**: Ethers.js v6, MetaMask integration
- **Backend**: Express.js, Node.js
- **Storage**: In-memory storage (MemStorage)
- **State Management**: TanStack Query (React Query)
- **Routing**: Wouter

## Features Implemented
1. **MetaMask Wallet Integration**
   - Connect/disconnect wallet functionality
   - Account and network detection
   - Persistent connection state

2. **User Registration**
   - Role selection (Teacher/Student)
   - Profile creation with username, bio, and profile image
   - Wallet address-based authentication

3. **Course Marketplace**
   - Browse all available courses
   - Search and filter functionality
   - Course cards with pricing, ratings, and enrollment count

4. **Course Management**
   - Multi-step course upload wizard for teachers
   - Course details with IPFS metadata support
   - Pricing configuration with ETH and token rewards

5. **Enrollment System**
   - Course enrollment and payment flow
   - Progress tracking
   - Course completion marking

6. **NFT Certificate Gallery**
   - View all earned certificates
   - Certificate details modal with blockchain verification
   - Download and share functionality

7. **Dashboard**
   - Student dashboard with enrolled courses and progress
   - Teacher dashboard with course stats and earnings
   - Statistics cards showing key metrics

## Project Structure
```
client/
├── src/
│   ├── components/
│   │   ├── ui/          # Shadcn UI components
│   │   ├── Header.tsx   # Navigation header with wallet integration
│   │   ├── Hero.tsx     # Landing page hero section
│   │   ├── CourseCard.tsx  # Reusable course card component
│   │   └── WalletConnectModal.tsx  # MetaMask connection modal
│   ├── contexts/
│   │   └── Web3Context.tsx  # Web3 provider for wallet state
│   ├── pages/
│   │   ├── Home.tsx          # Landing page
│   │   ├── Courses.tsx       # Course marketplace
│   │   ├── CourseDetail.tsx  # Individual course view
│   │   ├── Register.tsx      # User registration
│   │   ├── Dashboard.tsx     # User dashboard
│   │   ├── Certificates.tsx  # NFT certificate gallery
│   │   └── CourseUpload.tsx  # Multi-step course upload wizard
│   └── types/
│       └── ethereum.d.ts  # TypeScript definitions for MetaMask

server/
├── routes.ts    # API route handlers
└── storage.ts   # In-memory storage implementation

shared/
└── schema.ts    # Shared TypeScript types and Zod schemas
```

## Data Models
- **User**: Wallet address, username, role (teacher/student), bio, profile image
- **Course**: Title, description, instructor, price (ETH), reward tokens, IPFS hash, category
- **Enrollment**: Student, course, progress percentage, completion status
- **Certificate**: NFT token ID, student, course, transaction hash, issue date
- **Transaction**: Type, status, hash, amount, metadata

## Design System
- **Colors**: Purple and blue primary colors for Web3 aesthetic
- **Typography**: Inter for UI, Space Grotesk for headings
- **Components**: Shadcn UI component library
- **Spacing**: Consistent 4px/8px grid system
- **Animations**: Subtle hover effects and transitions

## Environment Variables
None required for development (uses in-memory storage and public IPFS gateways)

## Next Steps
- Implement backend API routes for all CRUD operations
- Connect frontend to backend with proper error handling
- Add loading states and optimistic updates
- Integrate with actual smart contracts (currently mocked)
- Deploy smart contracts and configure addresses
- Add IPFS pinning service integration
- Implement reward token distribution logic

## Recent Changes
- Initial project setup with complete frontend implementation
- All page components created with responsive design
- Web3 wallet integration with MetaMask
- Complete data schema and type definitions
- Comprehensive UI component library configured
