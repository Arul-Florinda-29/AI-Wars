import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ReadingToolPage from './pages/ReadingToolPage';
import AccessibilityPage from './pages/AccessibilityPage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import ReadingProgressPage from './pages/ReadingProgressPage';
import CertificatesPage from './pages/CertificatesPage';
import ChecklistsPage from './pages/ChecklistsPage';
import ChunkModePage from './pages/ChunkModePage';
import FlashcardsPage from './pages/FlashcardsPage';
import FocusTimerPage from './pages/FocusTimerPage';
import PeerWallPage from './pages/PeerWallPage';
import ReadingBuddyPage from './pages/ReadingBuddyPage';
import ThemesPage from './pages/ThemesPage';
import VoiceJournalPage from './pages/VoiceJournalPage';
import WordSimplifierPage from './pages/WordSimplifierPage';
import { Toaster } from '@/components/ui/sonner';

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
});

const readingToolRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/reading-tool',
  component: ReadingToolPage,
});

const accessibilityRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/accessibility',
  component: AccessibilityPage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: AboutPage,
});

const readingProgressRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/reading-progress',
  component: ReadingProgressPage,
});

const certificatesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/certificates',
  component: CertificatesPage,
});

const checklistsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/checklists',
  component: ChecklistsPage,
});

const chunkModeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/chunk-mode',
  component: ChunkModePage,
});

const flashcardsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/flashcards',
  component: FlashcardsPage,
});

const focusTimerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/focus-timer',
  component: FocusTimerPage,
});

const peerWallRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/peer-wall',
  component: PeerWallPage,
});

const readingBuddyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/reading-buddy',
  component: ReadingBuddyPage,
});

const themesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/themes',
  component: ThemesPage,
});

const voiceJournalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/voice-journal',
  component: VoiceJournalPage,
});

const wordSimplifierRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/word-simplifier',
  component: WordSimplifierPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  readingToolRoute,
  accessibilityRoute,
  aboutRoute,
  readingProgressRoute,
  certificatesRoute,
  checklistsRoute,
  chunkModeRoute,
  flashcardsRoute,
  focusTimerRoute,
  peerWallRoute,
  readingBuddyRoute,
  themesRoute,
  voiceJournalRoute,
  wordSimplifierRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="navy" enableSystem={false}>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}

export default App;
