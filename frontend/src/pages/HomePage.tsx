import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Book, Mic, Volume2, Gamepad2, ArrowRight, Sparkles } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Volume2,
      title: 'Text-to-Speech',
      description: 'Type any text and hear it read aloud with natural-sounding voices.',
      path: '/reading-tool',
      color: 'text-chart-1',
    },
    {
      icon: Mic,
      title: 'Speech-to-Text',
      description: 'Speak naturally and watch your words appear on screen instantly.',
      path: '/reading-tool',
      color: 'text-chart-2',
    },
    {
      icon: Gamepad2,
      title: 'Reading Games',
      description: 'Fun interactive activities to improve reading skills and comprehension.',
      path: '/accessibility',
      color: 'text-chart-3',
    },
  ];

  return (
    <div className="container py-8 md:py-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-accent/10 to-background border border-border/50 mb-12">
        <div className="absolute inset-0 bg-[url('/assets/generated/background-pattern.dim_1200x800.svg')] opacity-5 bg-cover bg-center" />
        <div className="relative px-6 py-12 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Empowering Readers</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
            Welcome to ReadAbility
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            A comprehensive accessibility platform designed to enhance reading skills through
            innovative tools and engaging activities. Learn, practice, and improve at your own pace.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => navigate({ to: '/reading-tool' })} className="gap-2">
              Get Started
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate({ to: '/about' })}
              className="gap-2"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="mb-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our suite of tools designed to make reading accessible and enjoyable for everyone
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer border-2 hover:border-primary/50"
                onClick={() => navigate({ to: feature.path })}
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${feature.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="gap-2 group-hover:gap-3 transition-all">
                    Try it now
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Visual Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10">
        <div className="absolute inset-0 bg-[url('/assets/generated/welcome-banner.dim_1000x300.svg')] opacity-10 bg-cover bg-center" />
        <div className="relative px-6 py-12 md:py-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Accessible Learning for Everyone
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-6">
            Our platform is designed with accessibility at its core, ensuring that everyone can
            benefit from our tools regardless of their reading level or abilities.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="px-4 py-2 rounded-full bg-background/80 border border-border">
              <span className="font-semibold text-primary">High Contrast</span>
            </div>
            <div className="px-4 py-2 rounded-full bg-background/80 border border-border">
              <span className="font-semibold text-primary">Large Text</span>
            </div>
            <div className="px-4 py-2 rounded-full bg-background/80 border border-border">
              <span className="font-semibold text-primary">Voice Control</span>
            </div>
            <div className="px-4 py-2 rounded-full bg-background/80 border border-border">
              <span className="font-semibold text-primary">Customizable Themes</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
