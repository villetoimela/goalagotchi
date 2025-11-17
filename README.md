# Goalagotchi

Turn saving money into a pet-care game. Build healthy saving habits with your virtual pet companion.

## Getting Started

### Prerequisites

- Node.js 20.x or later
- npm or pnpm
- Supabase account (free tier is fine)

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

4. Set up Supabase database:

- Create a new Supabase project at https://app.supabase.com
- Copy your project URL and anon key to `.env.local`
- Run the SQL schema from `docs/database-schema.sql` in the Supabase SQL editor

5. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
goalagotchi/
├── app/                    # Next.js app directory
│   ├── (auth)/            # Authentication pages (login, register)
│   ├── (dashboard)/       # Dashboard pages (home, growth, motivator, marketplace)
│   └── api/               # API routes
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── layout/           # Layout components (header, footer)
│   └── features/         # Feature-specific components
├── lib/                  # Utility libraries
│   ├── supabase/        # Supabase client setup
│   ├── hooks/           # Custom React hooks
│   └── utils/           # Utility functions
├── types/               # TypeScript type definitions
├── public/              # Static assets
└── docs/                # Documentation and SQL schemas
```

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **State Management**: Zustand, TanStack Query
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Deployment**: Vercel (recommended)

## Features

### Phase 1 - MVP (Current)

- [ ] User authentication (email/password)
- [ ] Onboarding questionnaire
- [ ] Manual savings entries
- [ ] XP and level system
- [ ] Home dashboard with pet visualization
- [ ] Growth chart view
- [ ] Projection/motivator view

### Phase 2 - Planned

- [ ] Marketplace with in-game currency
- [ ] Streak notifications
- [ ] Monthly recap emails
- [ ] Achievements and badges

### Phase 3 - Future

- [ ] Social features (friends, leaderboards)
- [ ] Automated bank connections (PSD2)
- [ ] Mobile app (React Native)

## Development

### Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Code Style

This project uses:
- ESLint for code linting
- Prettier for code formatting
- Tailwind CSS for styling

Run `npm run lint` before committing to ensure code quality.

## Database Schema

The database schema is defined in `docs/database-schema.sql`. Key tables:

- `profiles` - User profiles and settings
- `savings_entries` - Individual savings transactions
- `monthly_targets` - Monthly savings goals
- `pet_state` - Pet level, XP, and visual state
- `inventory_items` - User's purchased items
- `store_items` - Available marketplace items

## Environment Variables

Required environment variables:

- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `NEXT_PUBLIC_APP_URL` - Your app URL (for OAuth redirects)

## Contributing

This is currently a private project. If you'd like to contribute, please reach out to the project maintainers.

## License

All rights reserved.
