# DePIN Mapper - Base MiniApp

Discover, verify, and earn from nearby Decentralized Physical Infrastructure Network (DePIN) nodes.

## Features

- 🗺️ **Interactive Map**: Real-time node discovery with Leaflet maps
- 🎯 **Quest System**: Complete challenges to earn rewards
- 🏆 **Leaderboard**: Compete with other explorers
- 👤 **User Profiles**: Track your progress and achievements
- 💰 **Wallet Integration**: Connect your Base wallet for rewards
- 🎨 **Warm Social Theme**: Dark teal background with coral accents

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (via OnchainKit)
- **Styling**: Tailwind CSS with custom design system
- **Maps**: Leaflet & React Leaflet
- **Icons**: Lucide React

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   ```
   Add your OnchainKit API key from https://portal.cdp.coinbase.com/

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to http://localhost:3000

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main application page
│   ├── providers.tsx      # OnchainKit & React Query providers
│   └── globals.css        # Global styles & design tokens
├── components/
│   ├── layout/            # Header & Navigation
│   ├── map/               # Map view & node details
│   ├── quests/            # Quest cards & views
│   ├── leaderboard/       # Leaderboard view
│   ├── profile/           # User profile view
│   └── ui/                # Reusable UI components
└── lib/
    ├── types.ts           # TypeScript interfaces
    └── mock-data.ts       # Mock data for development
```

## Design System

### Colors
- **Background**: Dark teal (#0d3d3d)
- **Foreground**: Light gray (#f0f4f8)
- **Accent**: Coral (#ff6b6b)
- **Surface**: Medium teal (#154545)

### Typography
- **Display**: text-4xl font-semibold
- **Heading1**: text-3xl font-bold
- **Heading2**: text-2xl font-semibold
- **Body**: text-base font-normal
- **Caption**: text-sm font-medium

### Components
- Soft rounded borders (6-24px)
- Glass-morphism effects
- Smooth transitions (200-300ms)
- Hover states with elevation

## Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/depin-mapper)

## License

MIT License - feel free to use this project for your own DePIN applications!
