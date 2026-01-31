import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';
import { Palette, Check } from 'lucide-react';

export default function ThemesPage() {
  const { setTheme, theme } = useTheme();

  const themes = [
    {
      value: 'navy',
      label: 'Navy Blue',
      description: 'Classic dark blue with high contrast',
      color: 'oklch(0.25 0.08 250)',
      preview: 'bg-[oklch(0.25_0.08_250)]',
    },
    {
      value: 'forest',
      label: 'Forest Green',
      description: 'Calming green tones for reduced eye strain',
      color: 'oklch(0.35 0.12 150)',
      preview: 'bg-[oklch(0.35_0.12_150)]',
    },
    {
      value: 'sunset',
      label: 'Sunset Orange',
      description: 'Warm orange hues for a cozy reading experience',
      color: 'oklch(0.45 0.15 50)',
      preview: 'bg-[oklch(0.45_0.15_50)]',
    },
    {
      value: 'lavender',
      label: 'Lavender',
      description: 'Soft purple for a gentle, relaxing atmosphere',
      color: 'oklch(0.55 0.12 290)',
      preview: 'bg-[oklch(0.55_0.12_290)]',
    },
    {
      value: 'ocean',
      label: 'Ocean Teal',
      description: 'Cool teal tones inspired by the sea',
      color: 'oklch(0.40 0.10 200)',
      preview: 'bg-[oklch(0.40_0.10_200)]',
    },
    {
      value: 'blue',
      label: 'Blue Overlay',
      description: 'Light blue overlay to reduce visual stress',
      color: 'oklch(0.50 0.15 240)',
      preview: 'bg-[oklch(0.50_0.15_240)]',
    },
    {
      value: 'yellow',
      label: 'Yellow Overlay',
      description: 'Warm yellow tint for comfortable reading',
      color: 'oklch(0.75 0.15 90)',
      preview: 'bg-[oklch(0.75_0.15_90)]',
    },
    {
      value: 'pastel',
      label: 'Pastel',
      description: 'Soft pastel colors for minimal eye strain',
      color: 'oklch(0.85 0.08 180)',
      preview: 'bg-[oklch(0.85_0.08_180)]',
    },
  ];

  return (
    <div className="container py-8 md:py-12 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Customizable Backgrounds & Themes
        </h1>
        <p className="text-muted-foreground text-lg">
          Choose a theme that's comfortable for your eyes and enhances your reading experience
        </p>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-primary/10 to-accent/5 mb-8">
        <div className="absolute inset-0 bg-[url('/assets/generated/theme-customizer.dim_600x400.svg')] opacity-10 bg-cover bg-center" />
        <div className="relative p-6">
          <div className="flex items-center gap-3 mb-3">
            <Palette className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-semibold">Visual Comfort</h2>
          </div>
          <p className="text-muted-foreground">
            Different color schemes can help reduce visual stress and improve reading comfort.
            Experiment with various themes to find what works best for you!
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {themes.map((t) => (
          <Card
            key={t.value}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              theme === t.value ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => setTheme(t.value)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="flex items-center gap-2">
                    {t.label}
                    {theme === t.value && <Check className="h-5 w-5 text-primary" />}
                  </CardTitle>
                  <CardDescription className="mt-2">{t.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div
                  className={`h-24 rounded-lg border-2 ${t.preview}`}
                  style={{ backgroundColor: t.color }}
                />
                <Button
                  variant={theme === t.value ? 'default' : 'outline'}
                  className="w-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    setTheme(t.value);
                  }}
                >
                  {theme === t.value ? 'Active Theme' : 'Apply Theme'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-8 bg-gradient-to-br from-primary/5 to-accent/5">
        <CardHeader>
          <CardTitle>Accessibility Features</CardTitle>
          <CardDescription>All themes are designed with accessibility in mind</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <h4 className="font-semibold mb-1">High Contrast</h4>
                <p className="text-sm text-muted-foreground">
                  All themes maintain AA+ contrast ratios for readability
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <h4 className="font-semibold mb-1">Reduced Eye Strain</h4>
                <p className="text-sm text-muted-foreground">
                  Carefully selected colors to minimize visual fatigue
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <h4 className="font-semibold mb-1">Consistent Design</h4>
                <p className="text-sm text-muted-foreground">
                  Uniform layout and spacing across all themes
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <h4 className="font-semibold mb-1">Persistent Preference</h4>
                <p className="text-sm text-muted-foreground">
                  Your theme choice is saved automatically
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
