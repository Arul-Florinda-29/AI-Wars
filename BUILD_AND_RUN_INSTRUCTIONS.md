# AI Wars Help - Build and Run Instructions

## Project Overview

This is a **Multi-Page Accessibility Web App** designed to improve accessibility and reading skills through interactive tools and activities. The application features:

- **Reading Tool**: Text-to-Speech and Speech-to-Text capabilities
- **Accessibility Games**: Word matching, sentence builder, and reading speed challenges
- **Theme Customization**: Multiple color themes for better accessibility
- **Responsive Design**: Works across different screen sizes

## Project Structure

```
d:\AI Wars Help\
├── spec.md                          # Project specification document
├── BUILD_AND_RUN_INSTRUCTIONS.md    # This file
│
├── backend/                         # Motoko backend canister (Internet Computer)
│   ├── main.mo                      # Main backend actor
│   ├── migration.mo                 # Migration logic
│   └── authorization/               # Authorization modules
│       ├── access-control.mo
│       └── MixinAuthorization.mo
│
├── build-template/                  # Template files for building
│   ├── package.json                 # Root package configuration
│   ├── pnpm-lock.yaml              # pnpm lock file
│   ├── pnpm-workspace.yaml         # pnpm workspace config
│   ├── tsconfig.json               # TypeScript config
│   ├── scripts/                    # Build scripts
│   │   ├── prune-unused-images.js
│   │   └── resize-images.js
│   └── src/
│       ├── backend/
│       │   └── system-idl/
│       │       └── aaaaa-aa.did
│       └── frontend/
│           ├── package.json         # Frontend template package
│           ├── tsconfig.json
│           ├── vite.config.js
│           └── src/
│               ├── components/ui/   # UI component library
│               ├── hooks/
│               └── lib/
│
└── frontend/                        # Main application frontend
    ├── package.json                 # Frontend dependencies
    ├── vite.config.js              # Vite configuration
    ├── tsconfig.json               # TypeScript configuration
    ├── tsconfig.node.json          # TypeScript node configuration
    ├── postcss.config.js           # PostCSS configuration
    ├── tailwind.config.js          # Tailwind CSS configuration
    ├── index.html                  # HTML entry point
    ├── index.css                   # Global styles
    │
    └── src/
        ├── App.tsx                  # Main app component with routing
        ├── main.tsx                 # Application entry point
        ├── index.css                # Styles
        │
        ├── components/
        │   ├── Layout.tsx           # App layout with navigation
        │   └── ui/                  # Shadcn/UI components (46 components)
        │       ├── button.tsx
        │       ├── dialog.tsx
        │       ├── dropdown-menu.tsx
        │       ├── sonner.tsx
        │       └── ... (and more)
        │
        ├── hooks/
        │   ├── useQueries.ts        # React Query hooks
        │   └── useInternetIdentity.tsx  # Internet Identity provider
        │
        ├── pages/
        │   ├── HomePage.tsx         # Landing page
        │   ├── ReadingToolPage.tsx  # Text-to-Speech & Speech-to-Text
        │   ├── AccessibilityPage.tsx # Interactive games
        │   ├── AboutPage.tsx        # About & Terms
        │   ├── CertificatesPage.tsx
        │   ├── ChecklistsPage.tsx
        │   ├── ChunkModePage.tsx
        │   ├── FlashcardsPage.tsx
        │   ├── FocusTimerPage.tsx
        │   ├── LoginPage.tsx
        │   ├── PeerWallPage.tsx
        │   ├── ReadingBuddyPage.tsx
        │   ├── ReadingProgressPage.tsx
        │   ├── ThemesPage.tsx
        │   ├── VoiceJournalPage.tsx
        │   └── WordSimplifierPage.tsx
        │
        └── utils/
            └── urlParams.ts         # URL parameter utilities
```

## Technology Stack

### Frontend
- **Framework**: React 19.1.0
- **Build Tool**: Vite 5.4.1
- **Language**: TypeScript 5.8.3
- **Routing**: TanStack Router 1.131.8
- **State Management**: TanStack Query 5.24.0
- **Styling**: Tailwind CSS 3.4.17
- **UI Components**: Radix UI (Shadcn/UI)
- **Icons**: Lucide React 0.511.0, React Icons 5.4.0
- **Theming**: Next Themes 0.4.6
- **Notifications**: Sonner 1.7.4

### Backend (Internet Computer)
- **Language**: Motoko
- **Platform**: Internet Computer Protocol (ICP)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: >= 16.0.0 (Download from https://nodejs.org/)
- **npm**: Comes with Node.js (or use pnpm >= 7.0.0)
- **Git**: For version control (optional)

## Installation Steps

### 1. Navigate to Project Directory

```powershell
cd "d:\AI Wars Help\frontend"
```

### 2. Install Dependencies

```powershell
npm install
```

This command will install all required dependencies including:
- React and React DOM
- TanStack Router and Query
- Tailwind CSS and plugins
- Radix UI components
- Vite and build tools
- TypeScript and related tools

**Expected Output**: 
- Approximately 370 packages will be installed
- Installation time: ~2-3 minutes

### 3. Build the Application (Optional)

To create a production build:

```powershell
npm run build
```

**Output**: 
- Build artifacts will be created in `frontend/dist/` directory
- Includes optimized JavaScript, CSS, and HTML files
- Total bundle size: ~525 KB (JavaScript) + ~87 KB (CSS)

### 4. Run the Development Server

```powershell
npm run dev
```

**Expected Output**:
```
VITE v5.4.21  ready in 805 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
➜  press h + enter to show help
```

### 5. Access the Application

Open your web browser and navigate to:
- **Local URL**: http://localhost:3000/

The application will automatically open in your default browser (if configured).

## Available npm Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `npm run dev` | Start development server on port 3000 |
| `start` | `npm run start` | Alias for `dev` |
| `build` | `npm run build` | Build production-ready application |
| `preview` | `npm run preview` | Preview production build locally |
| `lint` | `npm run lint` | Check code for errors |
| `lint:fix` | `npm run lint:fix` | Fix linting errors automatically |

## Application Features

### Pages and Routes

1. **Home Page** (`/`)
   - Welcome banner with app overview
   - Feature highlights
   - Navigation to all sections

2. **Reading Tool** (`/reading-tool`)
   - **Text-to-Speech**: Type text and have it read aloud
   - **Speech-to-Text**: Record your voice and see live transcription
   - Uses browser Web Speech API

3. **Games/Accessibility** (`/accessibility`)
   - Word Matching Game
   - Sentence Builder
   - Reading Speed Challenge

4. **About Page** (`/about`)
   - App description and mission
   - Terms and Conditions (collapsible)
   - Privacy Information (collapsible)

### Theme Options

The app includes 5 accessible color themes:
- **Navy Blue** (default) - High contrast
- **Forest Green** - Nature-inspired
- **Sunset Orange** - Warm tones
- **Lavender** - Soft purple
- **Ocean Teal** - Cool blue-green

Themes are selectable from the navigation dropdown and persist in browser local storage.

## Development Workflow

### Making Changes

1. Edit files in `frontend/src/`
2. Save your changes
3. Vite will automatically hot-reload the browser
4. Check the console for any errors

### Adding New Pages

1. Create a new page component in `src/pages/`
2. Add the route in `src/App.tsx`
3. Add navigation link in `src/components/Layout.tsx`

### Adding UI Components

All UI components are located in `src/components/ui/` and are based on Shadcn/UI (Radix UI primitives).

## Configuration Files

### vite.config.js
- Configures Vite build tool
- Sets up React plugin
- Defines path aliases (`@` points to `./src`)
- Server port: 3000

### tailwind.config.js
- Tailwind CSS configuration
- Custom color themes using OKLCH color space
- Custom animations and plugins

### tsconfig.json
- TypeScript compiler options
- Enables strict type checking
- Sets up path mapping for imports

## Troubleshooting

### Issue: "Cannot find module 'react-icons'"
**Solution**: Run `npm install react-icons`

### Issue: Build fails with missing UI components
**Solution**: Ensure all UI components are copied from `build-template/src/frontend/src/components/ui/` to `frontend/src/components/ui/`

### Issue: Port 3000 already in use
**Solution**: 
- Stop any other process using port 3000
- Or modify `vite.config.js` to use a different port

### Issue: TypeScript errors
**Solution**: 
- Run `npm install` to ensure all type definitions are installed
- Check `tsconfig.json` for proper configuration

## Production Deployment

### Build for Production

```powershell
npm run build
```

### Preview Production Build

```powershell
npm run preview
```

### Deploy to Web Server

The `dist/` folder contains all static files needed for deployment:
- `index.html` - Entry HTML file
- `assets/` - JavaScript and CSS bundles
- Copy contents to your web server

### Recommended Hosting Platforms
- **Netlify**: Drag and drop `dist/` folder
- **Vercel**: Connect Git repository
- **GitHub Pages**: Configure for static site
- **Internet Computer**: Deploy as canister (requires dfx)

## Browser Compatibility

The app requires a modern browser with support for:
- **Web Speech API** (for text-to-speech and speech-to-text)
- **ES2020** features
- **CSS Grid** and **Flexbox**

### Supported Browsers
- ✅ Chrome 90+ (recommended)
- ✅ Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ⚠️ Opera 76+

## Accessibility Features

- High contrast color schemes
- Large, readable fonts (16px base)
- Keyboard navigation support
- Screen reader compatible
- ARIA labels on interactive elements
- Live transcription feedback

## Additional Resources

### Documentation
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TanStack Router](https://tanstack.com/router)
- [Shadcn/UI](https://ui.shadcn.com/)

### Web APIs Used
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [Local Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

## Quick Start Summary

```powershell
# 1. Navigate to frontend directory
cd "d:\AI Wars Help\frontend"

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open browser to http://localhost:3000/
```

## Project Status

✅ **Completed Steps:**
1. Created package.json with all dependencies
2. Installed all npm packages (371 packages)
3. Copied UI components from build template
4. Created necessary configuration files (vite, tsconfig, postcss)
5. Built production bundle successfully
6. Started development server
7. Application running at http://localhost:3000/

## Support & Contact

For issues or questions about this application:
- Check the browser console for errors
- Review this documentation
- Check the `spec.md` file for feature specifications

---

**Last Updated**: January 31, 2026  
**Version**: 0.0.0  
**Build Status**: ✅ Successful  
**Dev Server**: 🟢 Running at http://localhost:3000/
