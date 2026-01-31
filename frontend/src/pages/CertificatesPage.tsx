import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Award, Download, Printer, CheckCircle2, TrendingUp, BookOpen, Clock } from 'lucide-react';
import { toast } from 'sonner';

interface ProgressData {
  wordsRead: number;
  pagesCompleted: number;
  totalReadingTime: number;
  badges: string[];
  lastUpdated: number;
}

interface CertificateData {
  userName: string;
  achievement: string;
  completionDate: string;
  goalMet: string;
  percentage: number;
}

export default function CertificatesPage() {
  const [progress, setProgress] = useState<ProgressData | null>(null);
  const [currentUser, setCurrentUser] = useState<{ name: string; userType: string } | null>(null);
  const [certificate, setCertificate] = useState<CertificateData | null>(null);
  const certificateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load user data
    const userData = localStorage.getItem('readability-user');
    if (userData) {
      try {
        setCurrentUser(JSON.parse(userData));
      } catch (e) {
        console.error('Failed to parse user data');
      }
    }

    // Load progress data
    const savedProgress = localStorage.getItem('readingProgress');
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress));
    }
  }, []);

  const checkGoalCompletion = () => {
    if (!progress) return null;

    const goals = [
      {
        name: 'Word Master',
        requirement: 1000,
        current: progress.wordsRead,
        type: 'words',
        icon: BookOpen,
      },
      {
        name: 'Page Champion',
        requirement: 50,
        current: progress.pagesCompleted,
        type: 'pages',
        icon: BookOpen,
      },
      {
        name: 'Time Dedication',
        requirement: 60,
        current: progress.totalReadingTime,
        type: 'minutes',
        icon: Clock,
      },
    ];

    const completedGoals = goals.filter((goal) => goal.current >= goal.requirement);
    return { goals, completedGoals };
  };

  const generateCertificate = (goalName: string, goalType: string, current: number, requirement: number) => {
    if (!currentUser) {
      toast.error('Please log in to generate certificates');
      return;
    }

    const percentage = Math.min(Math.round((current / requirement) * 100), 100);
    
    if (percentage < 100) {
      toast.error('Goal not yet completed. Keep reading!');
      return;
    }

    const cert: CertificateData = {
      userName: currentUser.name,
      achievement: goalName,
      completionDate: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      goalMet: `${current} ${goalType}`,
      percentage,
    };

    setCertificate(cert);
    toast.success('Certificate generated successfully!');
  };

  const handlePrint = () => {
    if (!certificate) return;
    window.print();
  };

  const handleDownload = () => {
    if (!certificate || !certificateRef.current) return;

    // Create a simple text-based download
    const certificateText = `
CERTIFICATE OF ACHIEVEMENT

This certifies that

${certificate.userName}

has successfully completed the

${certificate.achievement}

Achievement Goal: ${certificate.goalMet}
Completion: ${certificate.percentage}%
Date: ${certificate.completionDate}

ReadAbility Learning Platform
    `;

    const blob = new Blob([certificateText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `certificate-${certificate.achievement.toLowerCase().replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success('Certificate downloaded!');
  };

  const goalData = checkGoalCompletion();

  return (
    <div className="container py-8 md:py-12 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Certificates
        </h1>
        <p className="text-muted-foreground text-lg">
          Earn and download completion certificates for your reading achievements
        </p>
      </div>

      {!currentUser && (
        <Card className="mb-8 border-2 border-warning/50 bg-warning/5">
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              Please log in to view and generate your certificates
            </p>
          </CardContent>
        </Card>
      )}

      {currentUser && !progress && (
        <Card className="mb-8 border-2 border-muted">
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              Start tracking your reading progress to earn certificates!
            </p>
          </CardContent>
        </Card>
      )}

      {currentUser && progress && goalData && (
        <>
          {/* Available Certificates */}
          <section className="mb-12">
            <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-primary/10 to-accent/5 mb-8">
              <div className="absolute inset-0 bg-[url('/assets/generated/certificate-gallery.dim_600x400.svg')] opacity-10 bg-cover bg-center" />
              <div className="relative p-6">
                <div className="flex items-center gap-3">
                  <Award className="h-6 w-6 text-primary" />
                  <h2 className="text-xl font-semibold">Available Certificates</h2>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {goalData.goals.map((goal, index) => {
                const Icon = goal.icon;
                const percentage = Math.min(Math.round((goal.current / goal.requirement) * 100), 100);
                const isCompleted = percentage >= 100;

                return (
                  <Card
                    key={index}
                    className={`transition-all ${
                      isCompleted
                        ? 'border-2 border-primary bg-primary/5 shadow-lg'
                        : 'border border-border/50'
                    }`}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <Icon className={`h-6 w-6 ${isCompleted ? 'text-primary' : 'text-muted-foreground'}`} />
                        {isCompleted && (
                          <Badge variant="default" className="gap-1">
                            <CheckCircle2 className="h-3 w-3" />
                            Completed
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-xl">{goal.name}</CardTitle>
                      <CardDescription>
                        {goal.current} / {goal.requirement} {goal.type}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">{percentage}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-500 ${
                              isCompleted ? 'bg-primary' : 'bg-muted-foreground'
                            }`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                      <Button
                        onClick={() => generateCertificate(goal.name, goal.type, goal.current, goal.requirement)}
                        disabled={!isCompleted}
                        className="w-full gap-2"
                        variant={isCompleted ? 'default' : 'outline'}
                      >
                        <Award className="h-4 w-4" />
                        {isCompleted ? 'Generate Certificate' : 'Not Yet Completed'}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* Generated Certificate Display */}
          {certificate && (
            <section className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Your Certificate</h2>
                <div className="flex gap-2">
                  <Button onClick={handleDownload} variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Download
                  </Button>
                  <Button onClick={handlePrint} variant="default" className="gap-2">
                    <Printer className="h-4 w-4" />
                    Print
                  </Button>
                </div>
              </div>

              <div
                ref={certificateRef}
                className="relative bg-background border-4 border-primary rounded-2xl p-12 shadow-2xl print:shadow-none"
              >
                <div className="absolute inset-0 bg-[url('/assets/generated/certificate-template.dim_800x600.svg')] opacity-5 bg-cover bg-center rounded-2xl" />
                <div className="relative text-center space-y-8">
                  <div className="flex justify-center">
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center border-4 border-primary">
                      <Award className="h-10 w-10 text-primary" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-3xl md:text-4xl font-bold text-primary mb-2">
                      Certificate of Achievement
                    </h3>
                    <p className="text-muted-foreground">ReadAbility Learning Platform</p>
                  </div>

                  <div className="space-y-4">
                    <p className="text-lg text-muted-foreground">This certifies that</p>
                    <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      {certificate.userName}
                    </h2>
                    <p className="text-lg text-muted-foreground">has successfully completed the</p>
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                      {certificate.achievement}
                    </h3>
                  </div>

                  <div className="flex justify-center gap-8 pt-4">
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground mb-1">Achievement Goal</p>
                      <p className="font-semibold text-lg">{certificate.goalMet}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground mb-1">Completion</p>
                      <p className="font-semibold text-lg">{certificate.percentage}%</p>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-border">
                    <p className="text-sm text-muted-foreground">Date of Completion</p>
                    <p className="font-semibold text-lg">{certificate.completionDate}</p>
                  </div>

                  <div className="flex justify-center items-center gap-2 pt-4">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <p className="text-sm font-medium text-primary">
                      Keep up the excellent work!
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Progress Summary */}
          <Card className="bg-gradient-to-br from-primary/5 to-accent/5">
            <CardHeader>
              <CardTitle>Your Reading Progress Summary</CardTitle>
              <CardDescription>Continue reading to unlock more certificates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-lg bg-background/50">
                  <BookOpen className="h-6 w-6 text-chart-1 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-chart-1">{progress.wordsRead.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Words Read</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-background/50">
                  <BookOpen className="h-6 w-6 text-chart-2 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-chart-2">{progress.pagesCompleted}</p>
                  <p className="text-sm text-muted-foreground">Pages Completed</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-background/50">
                  <Clock className="h-6 w-6 text-chart-3 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-chart-3">{progress.totalReadingTime} min</p>
                  <p className="text-sm text-muted-foreground">Reading Time</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
