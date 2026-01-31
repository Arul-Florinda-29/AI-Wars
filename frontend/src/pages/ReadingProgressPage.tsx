import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trophy, Star, BookOpen, Clock, Award, TrendingUp } from 'lucide-react';

interface ProgressData {
  wordsRead: number;
  pagesCompleted: number;
  readingTimeMinutes: number;
  badges: string[];
}

export default function ReadingProgressPage() {
  const [progress, setProgress] = useState<ProgressData>({
    wordsRead: 0,
    pagesCompleted: 0,
    readingTimeMinutes: 0,
    badges: [],
  });

  useEffect(() => {
    const saved = localStorage.getItem('readingProgress');
    if (saved) {
      setProgress(JSON.parse(saved));
    }
  }, []);

  const saveProgress = (newProgress: ProgressData) => {
    setProgress(newProgress);
    localStorage.setItem('readingProgress', JSON.stringify(newProgress));
  };

  const addProgress = (words: number, pages: number, minutes: number) => {
    const newProgress = {
      ...progress,
      wordsRead: progress.wordsRead + words,
      pagesCompleted: progress.pagesCompleted + pages,
      readingTimeMinutes: progress.readingTimeMinutes + minutes,
      badges: [...progress.badges],
    };

    // Award badges based on milestones
    if (newProgress.wordsRead >= 1000 && !newProgress.badges.includes('Word Wizard')) {
      newProgress.badges.push('Word Wizard');
    }
    if (newProgress.pagesCompleted >= 10 && !newProgress.badges.includes('Chapter Champion')) {
      newProgress.badges.push('Chapter Champion');
    }
    if (newProgress.readingTimeMinutes >= 60 && !newProgress.badges.includes('Hour Hero')) {
      newProgress.badges.push('Hour Hero');
    }
    if (newProgress.wordsRead >= 5000 && !newProgress.badges.includes('Reading Master')) {
      newProgress.badges.push('Reading Master');
    }

    saveProgress(newProgress);
  };

  const resetProgress = () => {
    if (confirm('Are you sure you want to reset all progress?')) {
      saveProgress({
        wordsRead: 0,
        pagesCompleted: 0,
        readingTimeMinutes: 0,
        badges: [],
      });
    }
  };

  const allBadges = [
    { name: 'Word Wizard', icon: Star, requirement: '1,000 words', earned: progress.badges.includes('Word Wizard') },
    { name: 'Chapter Champion', icon: BookOpen, requirement: '10 pages', earned: progress.badges.includes('Chapter Champion') },
    { name: 'Hour Hero', icon: Clock, requirement: '60 minutes', earned: progress.badges.includes('Hour Hero') },
    { name: 'Reading Master', icon: Trophy, requirement: '5,000 words', earned: progress.badges.includes('Reading Master') },
  ];

  return (
    <div className="container py-8 md:py-12 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Reading Progress Tracker
        </h1>
        <p className="text-muted-foreground text-lg">
          Track your reading journey and earn badges as you improve your skills
        </p>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-primary/10 to-accent/5 mb-8">
        <div className="absolute inset-0 bg-[url('/assets/generated/progress-dashboard.dim_800x600.svg')] opacity-10 bg-cover bg-center" />
        <div className="relative p-6">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-background/80 backdrop-blur">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  Words Read
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{progress.wordsRead.toLocaleString()}</div>
                <Progress value={(progress.wordsRead / 5000) * 100} className="mt-3" />
                <p className="text-xs text-muted-foreground mt-2">Goal: 5,000 words</p>
              </CardContent>
            </Card>

            <Card className="bg-background/80 backdrop-blur">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  Pages Completed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{progress.pagesCompleted}</div>
                <Progress value={(progress.pagesCompleted / 50) * 100} className="mt-3" />
                <p className="text-xs text-muted-foreground mt-2">Goal: 50 pages</p>
              </CardContent>
            </Card>

            <Card className="bg-background/80 backdrop-blur">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Reading Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">{progress.readingTimeMinutes} min</div>
                <Progress value={(progress.readingTimeMinutes / 300) * 100} className="mt-3" />
                <p className="text-xs text-muted-foreground mt-2">Goal: 300 minutes</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-primary" />
              Your Badges
            </CardTitle>
            <CardDescription>Achievements you've earned on your reading journey</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              {allBadges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.name}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      badge.earned
                        ? 'border-primary bg-primary/10'
                        : 'border-border bg-muted/30 opacity-50'
                    }`}
                  >
                    <div className="flex flex-col items-center text-center gap-2">
                      <Icon className={`h-8 w-8 ${badge.earned ? 'text-primary' : 'text-muted-foreground'}`} />
                      <div>
                        <div className="font-semibold text-sm">{badge.name}</div>
                        <div className="text-xs text-muted-foreground">{badge.requirement}</div>
                      </div>
                      {badge.earned && (
                        <Badge variant="default" className="text-xs">Earned!</Badge>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Quick Actions
            </CardTitle>
            <CardDescription>Log your reading progress manually</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <Button
                onClick={() => addProgress(100, 1, 5)}
                className="w-full justify-start"
                variant="outline"
              >
                <BookOpen className="h-4 w-4 mr-2" />
                Log 1 Page (≈100 words, 5 min)
              </Button>
              <Button
                onClick={() => addProgress(500, 5, 25)}
                className="w-full justify-start"
                variant="outline"
              >
                <Award className="h-4 w-4 mr-2" />
                Log 5 Pages (≈500 words, 25 min)
              </Button>
              <Button
                onClick={() => addProgress(1000, 10, 50)}
                className="w-full justify-start"
                variant="outline"
              >
                <Trophy className="h-4 w-4 mr-2" />
                Log 10 Pages (≈1,000 words, 50 min)
              </Button>
            </div>
            <div className="pt-4 border-t">
              <Button onClick={resetProgress} variant="destructive" className="w-full">
                Reset All Progress
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gradient-to-br from-primary/5 to-accent/5">
        <CardHeader>
          <CardTitle>Keep Going!</CardTitle>
          <CardDescription>
            Every word you read brings you closer to your goals. Stay consistent and watch your progress grow!
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
