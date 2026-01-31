import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Shuffle, RotateCcw, ChevronLeft, ChevronRight, Plus, Trash2, Volume2 } from 'lucide-react';
import { toast } from 'sonner';

interface Flashcard {
  id: string;
  front: string;
  back: string;
  icon: string;
  mastery: number;
}

const defaultFlashcards: Flashcard[] = [
  { id: '1', front: 'Comprehend', back: 'To understand something', icon: '🧠', mastery: 0 },
  { id: '2', front: 'Magnificent', back: 'Very beautiful or impressive', icon: '⭐', mastery: 0 },
  { id: '3', front: 'Enormous', back: 'Very large in size or amount', icon: '🏔️', mastery: 0 },
  { id: '4', front: 'Facilitate', back: 'To make something easier', icon: '🤝', mastery: 0 },
  { id: '5', front: 'Investigate', back: 'To examine or study carefully', icon: '🔍', mastery: 0 },
];

export default function FlashcardsPage() {
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [quizMode, setQuizMode] = useState(false);
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');
  const [newIcon, setNewIcon] = useState('📝');

  useEffect(() => {
    const saved = localStorage.getItem('flashcards');
    if (saved) {
      setFlashcards(JSON.parse(saved));
    } else {
      setFlashcards(defaultFlashcards);
    }
  }, []);

  const saveFlashcards = (newFlashcards: Flashcard[]) => {
    setFlashcards(newFlashcards);
    localStorage.setItem('flashcards', JSON.stringify(newFlashcards));
  };

  const addFlashcard = () => {
    if (!newFront.trim() || !newBack.trim()) {
      toast.error('Please fill in both front and back');
      return;
    }

    const newCard: Flashcard = {
      id: Date.now().toString(),
      front: newFront,
      back: newBack,
      icon: newIcon,
      mastery: 0,
    };

    saveFlashcards([...flashcards, newCard]);
    setNewFront('');
    setNewBack('');
    setNewIcon('📝');
    toast.success('Flashcard added!');
  };

  const deleteFlashcard = (id: string) => {
    if (confirm('Delete this flashcard?')) {
      const newCards = flashcards.filter((c) => c.id !== id);
      saveFlashcards(newCards);
      if (currentIndex >= newCards.length) {
        setCurrentIndex(Math.max(0, newCards.length - 1));
      }
      toast.info('Flashcard deleted');
    }
  };

  const shuffleCards = () => {
    const shuffled = [...flashcards].sort(() => Math.random() - 0.5);
    saveFlashcards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
    toast.success('Cards shuffled!');
  };

  const nextCard = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % flashcards.length);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  const markMastery = (level: number) => {
    const newCards = flashcards.map((card, idx) =>
      idx === currentIndex ? { ...card, mastery: level } : card
    );
    saveFlashcards(newCards);
    toast.success(`Mastery level: ${level}/3`);
    setTimeout(nextCard, 500);
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    } else {
      toast.error('Text-to-speech not supported');
    }
  };

  const currentCard = flashcards[currentIndex];
  const masteredCount = flashcards.filter((c) => c.mastery === 3).length;

  return (
    <div className="container py-8 md:py-12 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Interactive Flashcards
        </h1>
        <p className="text-muted-foreground text-lg">
          Learn vocabulary with interactive flashcards and track your mastery progress
        </p>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-primary/10 to-accent/5 mb-8">
        <div className="absolute inset-0 bg-[url('/assets/generated/flashcards-stack.dim_600x400.svg')] opacity-10 bg-cover bg-center" />
        <div className="relative p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-2">Your Progress</h2>
              <p className="text-muted-foreground">
                {masteredCount} of {flashcards.length} cards mastered
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={shuffleCards} className="gap-2">
                <Shuffle className="h-4 w-4" />
                Shuffle
              </Button>
              <Button
                variant={quizMode ? 'default' : 'outline'}
                onClick={() => setQuizMode(!quizMode)}
              >
                {quizMode ? 'Study Mode' : 'Quiz Mode'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {flashcards.length > 0 && currentCard ? (
        <div className="grid gap-6 mb-8">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardDescription>
                  Card {currentIndex + 1} of {flashcards.length}
                </CardDescription>
                <div className="flex gap-1">
                  {[1, 2, 3].map((level) => (
                    <div
                      key={level}
                      className={`w-2 h-2 rounded-full ${
                        currentCard.mastery >= level ? 'bg-primary' : 'bg-muted'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div
                className="relative h-64 cursor-pointer perspective-1000"
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <div
                  className={`absolute inset-0 transition-all duration-500 transform-style-3d ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  <div className="absolute inset-0 backface-hidden">
                    <div className="h-full flex flex-col items-center justify-center p-8 rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 border-2 border-primary/30">
                      <div className="text-6xl mb-4">{currentCard.icon}</div>
                      <h3 className="text-3xl font-bold text-center">{currentCard.front}</h3>
                      <p className="text-sm text-muted-foreground mt-4">Click to flip</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 backface-hidden rotate-y-180">
                    <div className="h-full flex flex-col items-center justify-center p-8 rounded-lg bg-gradient-to-br from-accent/20 to-primary/10 border-2 border-accent/30">
                      <p className="text-2xl text-center">{currentCard.back}</p>
                      <p className="text-sm text-muted-foreground mt-4">Click to flip back</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-6">
                <Button variant="outline" size="icon" onClick={prevCard}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => speakText(currentCard.front)}
                  >
                    <Volume2 className="h-4 w-4" />
                  </Button>
                  {quizMode && isFlipped && (
                    <>
                      <Button variant="outline" onClick={() => markMastery(1)}>
                        Hard
                      </Button>
                      <Button variant="outline" onClick={() => markMastery(2)}>
                        Good
                      </Button>
                      <Button variant="default" onClick={() => markMastery(3)}>
                        Easy
                      </Button>
                    </>
                  )}
                </div>

                <Button variant="outline" size="icon" onClick={nextCard}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card className="mb-8">
          <CardContent className="py-12 text-center text-muted-foreground">
            <p>No flashcards yet. Create your first one below!</p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Create New Flashcard</CardTitle>
          <CardDescription>Add vocabulary words to your study deck</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Front (Word)</label>
              <Input
                value={newFront}
                onChange={(e) => setNewFront(e.target.value)}
                placeholder="e.g., Magnificent"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Icon/Emoji</label>
              <Input
                value={newIcon}
                onChange={(e) => setNewIcon(e.target.value)}
                placeholder="⭐"
                maxLength={2}
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Back (Definition)</label>
            <Textarea
              value={newBack}
              onChange={(e) => setNewBack(e.target.value)}
              placeholder="e.g., Very beautiful or impressive"
              rows={3}
            />
          </div>
          <Button onClick={addFlashcard} className="w-full gap-2">
            <Plus className="h-4 w-4" />
            Add Flashcard
          </Button>
        </CardContent>
      </Card>

      {flashcards.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>All Flashcards ({flashcards.length})</CardTitle>
            <CardDescription>Manage your flashcard collection</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-3">
              {flashcards.map((card, idx) => (
                <div
                  key={card.id}
                  className="flex items-center gap-3 p-3 rounded-lg border bg-muted/30"
                >
                  <span className="text-2xl">{card.icon}</span>
                  <div className="flex-1">
                    <div className="font-semibold">{card.front}</div>
                    <div className="text-sm text-muted-foreground">{card.back}</div>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3].map((level) => (
                      <div
                        key={level}
                        className={`w-2 h-2 rounded-full ${
                          card.mastery >= level ? 'bg-primary' : 'bg-muted-foreground/30'
                        }`}
                      />
                    ))}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteFlashcard(card.id)}
                    className="h-8 w-8"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
