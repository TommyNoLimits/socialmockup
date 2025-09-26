# Social Mockup - Portfolio Dashboard

A modern portfolio management dashboard built with Next.js, TypeScript, and Tailwind CSS.

## Features

### Portfolio Dashboard
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, professional interface with cards and proper spacing
- **Portfolio Overview**: Display total portfolio value and performance metrics
- **Notifications**: Real-time notifications for investment opportunities
- **Performance Metrics**: Detailed performance tracking with visual indicators
- **Navigation**: Intuitive sidebar navigation
- **Empty States**: Proper handling of empty data states

### Social Features
- **Investment News**: Curated news articles with category filtering and trending indicators
- **AI Chat Assistant**: Powered by Perplexity AI for real-time investment insights and market analysis
- **Direct Messaging**: Private messaging system for investors to connect and share insights
- **Investment Groups**: Community groups based on interests, portfolio, and location
- **Group Recommendations**: AI-powered group suggestions based on user profile
- **Real-time Activity**: Live updates on group activity and member status

## Tech Stack

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **React 18**: Modern React with hooks

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   Create a `.env.local` file in the root directory:
   ```bash
   PERPLEXITY_API_KEY=your_perplexity_api_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Perplexity AI API integration
│   ├── social/
│   │   └── page.tsx              # Social features page
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                  # Main dashboard
└── components/
    ├── social/                   # Social feature components
    │   ├── NewsTab.tsx           # Investment news feed
    │   ├── ChatTab.tsx           # AI chat interface
    │   ├── DMTab.tsx             # Direct messaging
    │   └── GroupsTab.tsx         # Investment groups
    ├── Header.tsx
    ├── Sidebar.tsx
    ├── MainContent.tsx
    ├── PortfolioCard.tsx
    ├── NotificationsCard.tsx
    ├── PerformanceCard.tsx
    ├── NewsCard.tsx
    └── MarketsCard.tsx
```

## Components

- **Header**: Top navigation with logo, upload button, and user icons
- **Sidebar**: Left navigation menu with active state highlighting
- **MainContent**: Main dashboard area with all content cards
- **PortfolioCard**: Greeting and portfolio performance summary
- **NotificationsCard**: Investment opportunity notifications
- **PerformanceCard**: Detailed performance metrics
- **NewsCard**: News and insights section
- **MarketsCard**: Current market data section

## Styling

The application uses Tailwind CSS for styling with:
- Consistent color scheme (blue primary, gray neutrals)
- Responsive grid layouts
- Card-based design with shadows and borders
- Hover states and transitions
- Proper typography hierarchy

## Development

- **Linting**: ESLint for code quality
- **Type Checking**: TypeScript for type safety
- **Hot Reload**: Fast development with Next.js dev server
