## Tech Stack

### Core Framework
- **React 18** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server

### Routing & State Management
- **React Router DOM** - Client-side routing and navigation
- **Zustand** - Lightweight state management library

### UI & Styling
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for smooth transitions and effects (open source)
- **Lucide React** -  Icon library (also open source)

### Components & Architecture

#### Pages
All page components are located in `src/pages/`:

- `Home.tsx` - Main dashboard with status cards and quick actions
- `Connect.tsx` - EEG device connection and troubleshooting
- `Calibration.tsx` - Two-step calibration flow with animated feedback
- `FocusSession.tsx` - Main focus tracking interface with math challenges
- `Monitor.tsx` - Real-time EEG visualization dashboard
- `Experiment.tsx` - Research protocol creation and execution
- `Sessions.tsx` - Session history and analytics
- `Export.tsx` - Data export interface with multiple format options
- `Settings.tsx` - Application configuration and preferences


## Design System

### Color Palette
- **Background**: `bg-gray-950` (very dark)
- **Focus State**: Purple (`#a855f7`) to Pink (`#ec4899`) gradients
- **Neutral State**: Muted gray-purple tones
- **Distraction State**: Dim red-purple (`#9f5a78`)
- **UI Elements**: Gray scale (`gray-700` to `gray-950`)


## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Route-based page components
├── stores/             # Zustand state management
├── services/           # API and service layer (placeholders)
├── types/              # TypeScript type definitions
├── App.tsx             # Main app component with routing
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind config
```

## Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Type Checking
```bash
npm run typecheck
```

## Future Integration Points

The architecture is designed to support:
- **WebSocket EEG Streaming**: Real-time data from custom EEG hardware
- **Custom Hardware Integration**: Flexible device communication protocols
- **ML Model Inference**: Custom focus detection models or Braindecode integration
- **Data Pipeline**: Comprehensive dataset export for research and training
- **Cloud Storage**: Session backup and synchronization (Supabase ready)


## Sources & Credits

### Frameworks & Libraries
- [React](https://react.dev/) - UI framework by Meta
- [TypeScript](https://www.typescriptlang.org/) - Microsoft
- [Vite](https://vitejs.dev/) - Next generation frontend tooling
- [React Router](https://reactrouter.com/) - Declarative routing for React
- [Zustand](https://github.com/pmndrs/zustand) - Bear necessities for state management
- [Framer Motion](https://www.framer.com/motion/) - Production-ready motion library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Lucide React](https://lucide.dev/) - Beautiful & consistent icon toolkit

### Design Inspiration
- [Forest App](https://www.forestapp.cc/) - Focus and productivity with growing trees
- [Flocus](https://www.flocus.com/) - Clean productivity dashboard

### Potential EEG Analysis Libraries
- [Braindecode](https://braindecode.org/) - Deep learning for EEG (optional integration)
- [MNE-Python](https://mne.tools/) - MEG/EEG analysis (can be adapted for web)
- Custom ML models trained on your specific hardware configuration

