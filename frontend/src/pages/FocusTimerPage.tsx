import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, RotateCcw, Coffee, Clock } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';

export default function FocusTimerPage() {
  const [sessionLength, setSessionLength] = useState(25);
  const [breakLength, setBreakLength] = useState(5);
  const [timeLeft, setTimeLeft] = useState(sessionLength * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!isRunning) {
      setTimeLeft(isBreak ? breakLength * 60 : sessionLength * 60);
    }
  }, [sessionLength, breakLength, isBreak, isRunning]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, timeLeft]);

  const handleTimerComplete = () => {
    setIsRunning(false);
    playNotification();

    if (!isBreak) {
      setSessionsCompleted((prev) => prev + 1);
      toast.success('Focus session complete! Time for a break! ☕', {
        duration: 5000,
      });
      setIsBreak(true);
      setTimeLeft(breakLength * 60);
    } else {
      toast.success('Break complete! Ready for another session? 💪', {
        duration: 5000,
      });
      setIsBreak(false);
      setTimeLeft(sessionLength * 60);
    }
  };

  const playNotification = () => {
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setIsBreak(false);
    setTimeLeft(sessionLength * 60);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const totalSeconds = isBreak ? breakLength * 60 : sessionLength * 60;
  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;

  return (
    <div className="container py-8 md:py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Focus Timer with Break Reminders
        </h1>
        <p className="text-muted-foreground text-lg">
          Use the Pomodoro technique to maintain focus and take regular breaks
        </p>
      </div>

      <div className="grid gap-6">
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/assets/generated/focus-timer-display.dim_400x400.svg')] opacity-5 bg-cover bg-center" />
          <CardHeader className="relative">
            <CardTitle className="flex items-center gap-2">
              {isBreak ? (
                <>
                  <Coffee className="h-5 w-5 text-primary" />
                  Break Time
                </>
              ) : (
                <>
                  <Clock className="h-5 w-5 text-primary" />
                  Focus Session
                </>
              )}
            </CardTitle>
            <CardDescription>
              {isBreak
                ? 'Take a break and relax'
                : 'Stay focused on your reading task'}
            </CardDescription>
          </CardHeader>
          <CardContent className="relative space-y-6">
            <div className="text-center">
              <div
                className={`text-7xl md:text-8xl font-bold font-mono mb-4 ${
                  isBreak ? 'text-accent' : 'text-primary'
                }`}
              >
                {formatTime(timeLeft)}
              </div>
              <Progress value={progress} className="h-3 mb-6" />
              <div className="flex items-center justify-center gap-3">
                <Button
                  onClick={toggleTimer}
                  size="lg"
                  variant={isRunning ? 'outline' : 'default'}
                  className="gap-2"
                >
                  {isRunning ? (
                    <>
                      <Pause className="h-5 w-5" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-5 w-5" />
                      Start
                    </>
                  )}
                </Button>
                <Button onClick={resetTimer} size="lg" variant="outline" className="gap-2">
                  <RotateCcw className="h-5 w-5" />
                  Reset
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Session Settings</CardTitle>
              <CardDescription>Customize your focus and break durations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">Focus Duration</label>
                  <span className="text-sm text-muted-foreground">{sessionLength} minutes</span>
                </div>
                <Slider
                  value={[sessionLength]}
                  onValueChange={(value) => setSessionLength(value[0])}
                  min={5}
                  max={60}
                  step={5}
                  disabled={isRunning}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">Break Duration</label>
                  <span className="text-sm text-muted-foreground">{breakLength} minutes</span>
                </div>
                <Slider
                  value={[breakLength]}
                  onValueChange={(value) => setBreakLength(value[0])}
                  min={1}
                  max={15}
                  step={1}
                  disabled={isRunning}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Session History</CardTitle>
              <CardDescription>Track your productivity today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-6">
                <div className="text-5xl font-bold text-primary mb-2">{sessionsCompleted}</div>
                <p className="text-muted-foreground">
                  {sessionsCompleted === 1 ? 'Session' : 'Sessions'} Completed
                </p>
              </div>
              <div className="grid grid-cols-5 gap-2 mt-4">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-8 rounded ${
                      i < sessionsCompleted ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gradient-to-br from-primary/5 to-accent/5">
          <CardHeader>
            <CardTitle>How to Use the Pomodoro Technique</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
              <li>Choose a reading task to focus on</li>
              <li>Set the timer and work with full concentration</li>
              <li>When the timer rings, take a short break</li>
              <li>After 4 sessions, take a longer break (15-30 minutes)</li>
              <li>Repeat the cycle to maintain productivity</li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
