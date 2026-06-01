# CampusPulse - Frontend User Application

CampusPulse is a campus-focused news and gamification platform that keeps students engaged with campus updates, quizzes, and streaks.

## Project Structure

```
frontend-user/
├── public/           # Static assets
├── src/
│   ├── assets/       # Images, icons, and logos
│   ├── components/   # Reusable React components
│   ├── pages/        # Page components for routing
│   ├── routes/       # Route configuration
│   ├── services/     # API service calls
│   ├── hooks/        # Custom React hooks
│   ├── context/      # React Context for state management
│   ├── utils/        # Helper functions
│   └── App.jsx       # Main App component
├── package.json      # Project dependencies
├── vite.config.js    # Vite configuration
└── README.md         # Project documentation
```

## Setup Instructions

### Prerequisites
- Node.js (v16.0.0 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd frontend-user
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Features

- **User Authentication** - Login/Signup functionality
- **News Feed** - Browse and read campus news
- **Quiz System** - Engage with interactive quizzes
- **Streak Tracking** - Track daily activity streaks
- **Leaderboard** - Compete with other students
- **Bookmarks** - Save favorite articles
- **User Profile** - Manage user settings and preferences
- **Subscription** - Subscription plans and management

## Development Guidelines

### Component Structure
Each component should have its own folder:
```
components/
└── ComponentName/
    └── ComponentName.jsx
```

### Naming Conventions
- Components: PascalCase (e.g., `NewsCard.jsx`)
- Files: PascalCase for components, camelCase for utilities
- CSS Classes: kebab-case (e.g., `news-card`)

### State Management
- Use React Context for global state (Auth, User preferences)
- Use custom hooks for shared logic
- Use local state for component-specific data

### API Integration
- Use services in `src/services/` for API calls
- Implement error handling and loading states
- Use axios for HTTP requests

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT