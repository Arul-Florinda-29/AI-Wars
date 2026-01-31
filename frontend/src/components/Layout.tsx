import { Outlet, useNavigate, useRouterState } from '@tanstack/react-router';
import { Book, Home, Gamepad2, Info, Palette, LogIn, BookMarked, Award, CheckCircle2, Zap, Lightbulb, Heart, Users, Clock, Sparkles, Headphones, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTheme } from 'next-themes';

export default function Layout() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { setTheme, theme } = useTheme();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/login', label: 'Login', icon: LogIn },
    { path: '/reading-tool', label: 'Reading Tool', icon: Book },
    { path: '/accessibility', label: 'Games', icon: Gamepad2 },
    { path: '/reading-progress', label: 'Reading Progress', icon: BookMarked },
    { path: '/certificates', label: 'Certificates', icon: Award },
    { path: '/checklists', label: 'Checklists', icon: CheckCircle2 },
    { path: '/chunk-mode', label: 'Chunk Mode', icon: Zap },
    { path: '/flashcards', label: 'Flashcards', icon: Lightbulb },
    { path: '/focus-timer', label: 'Focus Timer', icon: Clock },
    { path: '/peer-wall', label: 'Peer Wall', icon: Users },
    { path: '/reading-buddy', label: 'Reading Buddy', icon: Heart },
    { path: '/themes', label: 'Themes', icon: Palette },
    { path: '/voice-journal', label: 'Voice Journal', icon: Headphones },
    { path: '/word-simplifier', label: 'Word Simplifier', icon: Wand2 },
    { path: '/about', label: 'About', icon: Info },
  ];

  const themes = [
    { value: 'navy', label: 'Navy Blue', color: 'oklch(0.25 0.08 250)' },
    { value: 'forest', label: 'Forest Green', color: 'oklch(0.35 0.12 150)' },
    { value: 'sunset', label: 'Sunset Orange', color: 'oklch(0.45 0.15 50)' },
    { value: 'lavender', label: 'Lavender', color: 'oklch(0.55 0.12 290)' },
    { value: 'ocean', label: 'Ocean Teal', color: 'oklch(0.40 0.10 200)' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Book className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              ReadAbility
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.path;
              return (
                <Button
                  key={item.path}
                  variant={isActive ? 'default' : 'ghost'}
                  onClick={() => navigate({ to: item.path })}
                  className="gap-2"
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="relative">
                  <Palette className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {themes.map((t) => (
                  <DropdownMenuItem
                    key={t.value}
                    onClick={() => setTheme(t.value)}
                    className="flex items-center gap-3"
                  >
                    <div
                      className="w-4 h-4 rounded-full border-2 border-border"
                      style={{ backgroundColor: t.color }}
                    />
                    <span>{t.label}</span>
                    {theme === t.value && <span className="ml-auto">✓</span>}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden border-t border-border/40 bg-background/95">
          <div className="container flex items-center justify-around py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.path;
              return (
                <Button
                  key={item.path}
                  variant={isActive ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => navigate({ to: item.path })}
                  className="flex-col h-auto py-2 gap-1"
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-xs">{item.label}</span>
                </Button>
              );
            })}
          </div>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border/40 bg-muted/30 py-6 mt-12">
        <div className="container text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-2 flex-wrap">
            © 2026 ReadAbility. Built with{' '}
            <span className="text-destructive">❤</span> for accessibility and education.
          </p>
        </div>
      </footer>
    </div>
  );
}
