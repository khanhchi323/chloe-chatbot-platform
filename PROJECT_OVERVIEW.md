# Raise Chloe - Project Overview

## 🎯 Project Purpose

**Raise Chloe** is a transparent donation platform built to support Chloe (Nguyen Pham Khanh Chi), a Vietnamese software engineer, on her journey to become a Software Engineer Key Opinion Leader (KOL). The platform allows people to make donations with full transparency and tracking.

## 🏗️ Technology Stack

### Core Framework
- **Next.js 16.1.0** - React framework with App Router
- **React 19.2.3** - UI library
- **TypeScript 5** - Type safety

### Styling & UI
- **Tailwind CSS 4** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
  - Avatar, Collapsible, Dialog, Dropdown Menu, Separator, Tooltip
- **Lucide React** - Icon library
- **next-themes** - Theme management (dark/light mode support)

### Payment Integration
- **Momo Payment Gateway** - Primary payment method for Vietnamese users
  - Test and production environments
  - HMAC-SHA256 signature verification
  - IPN (Instant Payment Notification) callbacks

## 📁 Project Structure

```
chloe-chatbot-platform/
├── app/                          # Next.js App Router pages
│   ├── (auth)/                   # Authentication routes (grouped)
│   │   ├── login/               # Login page
│   │   └── register/            # Registration page
│   ├── (chat)/                   # Chat routes (grouped)
│   │   ├── admin/               # Admin chat interface
│   │   └── user/                # User chat interface
│   ├── api/                      # API routes
│   │   └── momo/                # Momo payment API
│   │       ├── create-payment/  # Create payment request
│   │       └── ipn/             # Payment notification callback
│   ├── donate/                   # Donation pages
│   │   ├── page.tsx             # Main donation form
│   │   ├── success/             # Success page after payment
│   │   └── momo-mock/           # Mock payment page for testing
│   ├── dashboard/                # Dashboard page
│   ├── about/                    # About page
│   ├── page.tsx                  # Homepage (landing page)
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
│
├── components/                    # React components
│   ├── ui/                       # Reusable UI components (shadcn/ui)
│   ├── app-sidebar.tsx           # Application sidebar
│   ├── momo-logo.tsx             # Momo payment logo component
│   ├── mode-toggle.tsx           # Dark/light mode toggle
│   ├── nav-*.tsx                 # Navigation components
│   └── scroll-reveal.tsx         # Scroll animation component
│
├── lib/                          # Utility libraries
│   ├── momo-payment.ts          # Momo payment integration logic
│   └── utils.ts                 # General utilities
│
├── hooks/                        # Custom React hooks
│   └── use-mobile.ts            # Mobile detection hook
│
├── public/                       # Static assets
│   ├── chi.jpg                  # Chloe's profile picture
│   └── momo.png                 # Momo logo
│
└── Documentation files:
    ├── README.md                 # Basic Next.js setup guide
    ├── MOMO_SETUP.md            # Momo payment setup instructions
    ├── MOMO_INTEGRATION_SUMMARY.md  # Implementation details
    ├── UI_TEST_REPORT.md        # UI testing results
    └── DEPLOY_CHECKLIST.md      # Deployment checklist
```

## 🎨 Key Features

### 1. Landing Page (`/`)
- **Hero Section**: Eye-catching gradient design with call-to-action buttons
- **Stats Display**: Shows donation metrics (currently static)
- **Features Section**: Highlights platform benefits (transparency, ease of use, impact)
- **About Chloe Section**: 
  - Profile information (name, age, nationality, birthday)
  - Achievements (Japanese N3 certificate)
  - Goal: Becoming a Software Engineer KOL
- **Call-to-Action**: Multiple donation prompts throughout the page
- **Animations**: ScrollReveal animations for engaging UX

### 2. Donation Page (`/donate`)
- **Amount Selection**: 
  - Pre-set amounts ($5, $10, $25, $50, $100, $250)
  - Custom amount input
  - Minimum: $0.42 (10,000 VND)
- **Donor Information**:
  - Name and email fields
  - Anonymous donation option
- **Payment Methods**:
  - **Momo** (Primary) - Fully functional, Vietnamese e-wallet
  - Credit Card (Coming soon - placeholder)
  - PayPal (Coming soon - placeholder)
- **Bilingual Support**: Vietnamese and English text
- **Payment Flow**: Redirects to Momo payment page or mock payment

### 3. Payment Integration

#### Momo Payment Flow:
1. User fills donation form and clicks "Donate"
2. Frontend calls `/api/momo/create-payment`
3. Backend:
   - Validates amount (minimum 10,000 VND)
   - Converts USD to VND (~24,000 VND/USD)
   - Generates HMAC-SHA256 signature
   - Creates payment request with Momo API
   - Returns payment URL, deeplink, and QR code
4. User redirected to Momo payment page
5. User completes payment on Momo
6. Momo redirects to `/donate/success`
7. Momo sends IPN to `/api/momo/ipn` for server-side confirmation

#### Security Features:
- HMAC-SHA256 signature generation and verification
- Secret key never exposed to client
- IPN signature verification
- Donor data encrypted in extraData

### 4. Success Page (`/donate/success`)
- Bilingual success message
- Displays order ID
- Links to make another donation or return home

## 🔧 Configuration

### Environment Variables Required

Create a `.env.local` file in the root directory:

```env
# Momo Payment Gateway Configuration
MOMO_ENVIRONMENT=test  # or 'production'
MOMO_PARTNER_CODE=your_partner_code_here
MOMO_ACCESS_KEY=your_access_key_here
MOMO_SECRET_KEY=your_secret_key_here

# Base URL for your application
NEXT_PUBLIC_BASE_URL=http://localhost:3005  # or your production URL
```

### Momo Setup
1. Register at [Momo Developers Portal](https://developers.momo.vn)
2. Get partner credentials (Partner Code, Access Key, Secret Key)
3. Configure environment variables
4. Test in test environment first
5. Switch to production when ready

## 🚀 Development

### Running the Project

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

The app will be available at `http://localhost:3000` (or port specified in your config).

## 📊 Current Status

### ✅ Implemented Features
- Beautiful, responsive landing page
- Donation form with amount selection
- Momo payment integration (test & production)
- Payment success page
- Bilingual support (Vietnamese/English)
- Mock payment flow for testing without credentials
- Security features (signature verification)
- Mobile-responsive design
- Dark/light mode support (theme provider)

### 🚧 Placeholder Features
- Credit Card payment (UI ready, not implemented)
- PayPal payment (UI ready, not implemented)
- Authentication system (routes exist but not fully implemented)
- Chat functionality (routes exist but not fully implemented)
- Dashboard (page exists but minimal content)
- Database integration (IPN endpoint ready for DB hooks)

### 📝 Future Enhancements
- Real-time exchange rates (currently hardcoded)
- Database integration for donation tracking
- Email notifications
- Donation history page
- Recurring donations
- Analytics dashboard
- Multi-currency support

## 🎯 Key Design Decisions

1. **Momo as Primary Payment**: Chosen because it's the most popular payment method in Vietnam, where Chloe is from.

2. **Bilingual Support**: Vietnamese and English to serve both local and international donors.

3. **Mock Payment Flow**: Allows development and testing without Momo credentials, making it easier for contributors.

4. **Transparency Focus**: The platform emphasizes transparency with public tracking (UI ready, backend integration pending).

5. **Modern UI**: Uses gradient designs, animations, and a pink/rose color scheme to create an elegant, trustworthy appearance.

## 🔍 Important Files to Understand

1. **`app/page.tsx`** - Main landing page with all sections
2. **`app/donate/page.tsx`** - Donation form and payment method selection
3. **`lib/momo-payment.ts`** - Core Momo payment logic (signature generation, API calls)
4. **`app/api/momo/create-payment/route.ts`** - Payment creation endpoint
5. **`app/api/momo/ipn/route.ts`** - Payment notification callback handler
6. **`components/momo-logo.tsx`** - Momo branding component

## 📚 Documentation Files

- **MOMO_SETUP.md** - Complete guide for setting up Momo payment
- **MOMO_INTEGRATION_SUMMARY.md** - Technical implementation details
- **UI_TEST_REPORT.md** - UI element testing results
- **DEPLOY_CHECKLIST.md** - Deployment preparation checklist

## 🐛 Known Limitations

1. **Exchange Rate**: Currently hardcoded at 24,000 VND/USD (can be updated to real-time rates)
2. **Database**: No database integration yet (IPN endpoint ready for hooks)
3. **Email**: No email notifications yet
4. **Stats**: Homepage stats are static (not connected to backend)

## 💡 Getting Started as a Developer

1. **Clone and Install**:
   ```bash
   git clone <repo-url>
   cd chloe-chatbot-platform
   npm install
   ```

2. **Set Up Environment**:
   - Copy `.env.example` to `.env.local` (if exists)
   - Add Momo credentials (or use mock mode)

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Explore the Codebase**:
   - Start with `app/page.tsx` to see the landing page
   - Check `app/donate/page.tsx` for donation flow
   - Review `lib/momo-payment.ts` for payment logic

5. **Test Payment Flow**:
   - Without Momo credentials: Uses mock payment
   - With Momo credentials: Uses real Momo test environment

## 🎨 Design System

- **Primary Colors**: Pink (#EC4899) and Rose (#F43F5E)
- **Gradients**: Used extensively for modern, elegant look
- **Typography**: Clean, modern fonts with good hierarchy
- **Components**: Built with Radix UI for accessibility
- **Animations**: Subtle scroll animations and hover effects

## 🌐 Routes Overview

- `/` - Landing page
- `/donate` - Donation form
- `/donate/success` - Payment success page
- `/donate/momo-mock` - Mock payment page (for testing)
- `/about` - About page (placeholder)
- `/dashboard` - Dashboard (placeholder)
- `/login` - Login page (placeholder)
- `/register` - Registration page (placeholder)
- `/api/momo/create-payment` - Create payment API
- `/api/momo/ipn` - Payment notification API

---

**Note**: This is a donation platform focused on supporting Chloe's journey. The codebase is well-structured and ready for further development and enhancements.

