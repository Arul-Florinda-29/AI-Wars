import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Gamepad2, Trophy, Star, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Progress } from '@/components/ui/progress';

type Game = 'word-match' | 'sentence-builder' | 'reading-speed';

export default function AccessibilityPage() {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  const games = [
    {
      id: 'word-match' as Game,
      title: 'Word Matching',
      description: 'Match words with their definitions to improve vocabulary',
      difficulty: 'Easy',
      color: 'text-chart-1',
      bgColor: 'bg-chart-1/10',
      borderColor: 'border-chart-1/30',
    },
    {
      id: 'sentence-builder' as Game,
      title: 'Sentence Builder',
      description: 'Arrange words in the correct order to form sentences',
      difficulty: 'Medium',
      color: 'text-chart-2',
      bgColor: 'bg-chart-2/10',
      borderColor: 'border-chart-2/30',
    },
    {
      id: 'reading-speed' as Game,
      title: 'Reading Speed Challenge',
      description: 'Read passages and answer questions to test comprehension',
      difficulty: 'Hard',
      color: 'text-chart-3',
      bgColor: 'bg-chart-3/10',
      borderColor: 'border-chart-3/30',
    },
  ];

  if (selectedGame === 'word-match') {
    return <WordMatchGame onBack={() => setSelectedGame(null)} />;
  }

  if (selectedGame === 'sentence-builder') {
    return <SentenceBuilderGame onBack={() => setSelectedGame(null)} />;
  }

  if (selectedGame === 'reading-speed') {
    return <ReadingSpeedGame onBack={() => setSelectedGame(null)} />;
  }

  return (
    <div className="container py-8 md:py-12 max-w-6xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Reading Games</h1>
        <p className="text-muted-foreground text-lg">
          Improve your reading skills through fun and interactive activities
        </p>
      </div>

      {/* Hero Image */}
      <div className="relative overflow-hidden rounded-2xl mb-12 border border-border/50">
        <img
          src="/assets/generated/reading-games-hero.dim_600x400.svg"
          alt="Reading Games"
          className="w-full h-64 object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent flex items-end">
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-2">Learn Through Play</h2>
            <p className="text-muted-foreground">
              Engaging activities designed to enhance reading comprehension
            </p>
          </div>
        </div>
      </div>

      {/* Games Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {games.map((game) => (
          <Card
            key={game.id}
            className={`group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer border-2 ${game.borderColor}`}
            onClick={() => setSelectedGame(game.id)}
          >
            <CardHeader>
              <div className={`w-12 h-12 rounded-lg ${game.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Gamepad2 className={`h-6 w-6 ${game.color}`} />
              </div>
              <div className="flex items-center justify-between mb-2">
                <CardTitle className="text-xl">{game.title}</CardTitle>
                <Badge variant="outline">{game.difficulty}</Badge>
              </div>
              <CardDescription className="text-base">{game.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" className="w-full gap-2 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Gamepad2 className="h-4 w-4" />
                Play Now
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Benefits Section */}
      <div className="mt-12 grid md:grid-cols-2 gap-6">
        <Card className="bg-gradient-to-br from-primary/10 to-background">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-primary" />
              Benefits of Reading Games
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Improve vocabulary and word recognition</p>
            <p>• Enhance reading comprehension skills</p>
            <p>• Build confidence in reading abilities</p>
            <p>• Make learning fun and engaging</p>
            <p>• Track progress over time</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-accent/10 to-background">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-accent" />
              How to Get Started
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Choose a game that matches your skill level</p>
            <p>• Read the instructions carefully</p>
            <p>• Take your time and don't rush</p>
            <p>• Practice regularly for best results</p>
            <p>• Challenge yourself with harder levels</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Word Match Game Component
function WordMatchGame({ onBack }: { onBack: () => void }) {
  const [score, setScore] = useState(0);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [selectedDefinition, setSelectedDefinition] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);

  const wordPairs = [
    { word: 'Accessible', definition: 'Easy to approach, reach, or use' },
    { word: 'Comprehension', definition: 'The ability to understand something' },
    { word: 'Vocabulary', definition: 'The body of words used in a language' },
    { word: 'Fluency', definition: 'The ability to read smoothly and accurately' },
  ];

  const handleWordClick = (word: string) => {
    if (matched.includes(word)) return;
    setSelectedWord(word);
    if (selectedDefinition) {
      checkMatch(word, selectedDefinition);
    }
  };

  const handleDefinitionClick = (definition: string) => {
    if (matched.some((w) => wordPairs.find((p) => p.word === w)?.definition === definition)) return;
    setSelectedDefinition(definition);
    if (selectedWord) {
      checkMatch(selectedWord, definition);
    }
  };

  const checkMatch = (word: string, definition: string) => {
    const pair = wordPairs.find((p) => p.word === word && p.definition === definition);
    if (pair) {
      setMatched([...matched, word]);
      setScore(score + 10);
      toast.success('Correct match! +10 points');
    } else {
      toast.error('Not a match. Try again!');
    }
    setSelectedWord(null);
    setSelectedDefinition(null);
  };

  const handleReset = () => {
    setScore(0);
    setMatched([]);
    setSelectedWord(null);
    setSelectedDefinition(null);
  };

  const progress = (matched.length / wordPairs.length) * 100;

  return (
    <div className="container py-8 md:py-12 max-w-4xl">
      <div className="mb-6">
        <Button variant="outline" onClick={onBack} className="mb-4">
          ← Back to Games
        </Button>
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold">Word Matching</h1>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Score: {score}
            </Badge>
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {matched.length === wordPairs.length ? (
        <Card className="border-2 border-primary">
          <CardContent className="py-12 text-center">
            <Trophy className="h-16 w-16 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Congratulations!</h2>
            <p className="text-muted-foreground mb-6">
              You matched all words correctly! Final Score: {score}
            </p>
            <Button onClick={handleReset} size="lg">
              Play Again
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Words</CardTitle>
              <CardDescription>Click on a word</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {wordPairs.map((pair) => (
                <Button
                  key={pair.word}
                  variant={selectedWord === pair.word ? 'default' : 'outline'}
                  className="w-full justify-start text-lg h-auto py-4"
                  onClick={() => handleWordClick(pair.word)}
                  disabled={matched.includes(pair.word)}
                >
                  {matched.includes(pair.word) && <CheckCircle2 className="h-5 w-5 mr-2" />}
                  {pair.word}
                </Button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Definitions</CardTitle>
              <CardDescription>Click on a definition</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {wordPairs.map((pair) => {
                const isMatched = matched.some((w) => wordPairs.find((p) => p.word === w)?.definition === pair.definition);
                return (
                  <Button
                    key={pair.definition}
                    variant={selectedDefinition === pair.definition ? 'default' : 'outline'}
                    className="w-full justify-start text-left h-auto py-4"
                    onClick={() => handleDefinitionClick(pair.definition)}
                    disabled={isMatched}
                  >
                    {isMatched && <CheckCircle2 className="h-5 w-5 mr-2 flex-shrink-0" />}
                    <span className="flex-1">{pair.definition}</span>
                  </Button>
                );
              })}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

// Sentence Builder Game Component
function SentenceBuilderGame({ onBack }: { onBack: () => void }) {
  const [score, setScore] = useState(0);
  const [currentSentence, setCurrentSentence] = useState(0);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);

  const sentences = [
    { correct: ['Reading', 'is', 'a', 'valuable', 'skill'], shuffled: ['skill', 'Reading', 'valuable', 'is', 'a'] },
    { correct: ['Practice', 'makes', 'perfect', 'every', 'day'], shuffled: ['every', 'perfect', 'Practice', 'day', 'makes'] },
    { correct: ['Learning', 'should', 'be', 'fun', 'and', 'engaging'], shuffled: ['fun', 'should', 'and', 'Learning', 'engaging', 'be'] },
  ];

  const current = sentences[currentSentence];

  const handleWordClick = (word: string) => {
    if (selectedWords.includes(word)) {
      setSelectedWords(selectedWords.filter((w) => w !== word));
    } else {
      setSelectedWords([...selectedWords, word]);
    }
  };

  const handleCheck = () => {
    const isCorrect = JSON.stringify(selectedWords) === JSON.stringify(current.correct);
    if (isCorrect) {
      setScore(score + 20);
      toast.success('Perfect sentence! +20 points');
      if (currentSentence < sentences.length - 1) {
        setTimeout(() => {
          setCurrentSentence(currentSentence + 1);
          setSelectedWords([]);
        }, 1000);
      }
    } else {
      toast.error('Not quite right. Try again!');
    }
  };

  const handleReset = () => {
    setScore(0);
    setCurrentSentence(0);
    setSelectedWords([]);
  };

  const progress = ((currentSentence + 1) / sentences.length) * 100;

  return (
    <div className="container py-8 md:py-12 max-w-4xl">
      <div className="mb-6">
        <Button variant="outline" onClick={onBack} className="mb-4">
          ← Back to Games
        </Button>
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold">Sentence Builder</h1>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Score: {score}
            </Badge>
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {currentSentence >= sentences.length ? (
        <Card className="border-2 border-primary">
          <CardContent className="py-12 text-center">
            <Trophy className="h-16 w-16 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Excellent Work!</h2>
            <p className="text-muted-foreground mb-6">
              You completed all sentences! Final Score: {score}
            </p>
            <Button onClick={handleReset} size="lg">
              Play Again
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Sentence {currentSentence + 1} of {sentences.length}</CardTitle>
              <CardDescription>Arrange the words in the correct order</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Selected Words Area */}
              <div className="min-h-[80px] p-4 border-2 border-dashed border-primary/30 rounded-lg bg-primary/5">
                <p className="text-sm text-muted-foreground mb-2">Your sentence:</p>
                <div className="flex flex-wrap gap-2">
                  {selectedWords.length === 0 ? (
                    <span className="text-muted-foreground italic">Click words below to build your sentence</span>
                  ) : (
                    selectedWords.map((word, index) => (
                      <Badge
                        key={index}
                        variant="default"
                        className="text-lg px-4 py-2 cursor-pointer"
                        onClick={() => handleWordClick(word)}
                      >
                        {word}
                      </Badge>
                    ))
                  )}
                </div>
              </div>

              {/* Available Words */}
              <div>
                <p className="text-sm text-muted-foreground mb-3">Available words:</p>
                <div className="flex flex-wrap gap-3">
                  {current.shuffled.map((word, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="lg"
                      onClick={() => handleWordClick(word)}
                      disabled={selectedWords.includes(word)}
                      className="text-lg"
                    >
                      {word}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handleCheck}
                  disabled={selectedWords.length !== current.correct.length}
                  size="lg"
                  className="gap-2"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  Check Answer
                </Button>
                <Button
                  onClick={() => setSelectedWords([])}
                  variant="outline"
                  size="lg"
                  className="gap-2"
                >
                  <XCircle className="h-5 w-5" />
                  Clear
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

// Reading Speed Game Component
function ReadingSpeedGame({ onBack }: { onBack: () => void }) {
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const passages = [
    {
      text: 'Reading is one of the most important skills we can develop. It opens doors to knowledge, imagination, and understanding. Through reading, we can explore new worlds, learn about different cultures, and gain insights into the human experience.',
      question: 'According to the passage, what does reading help us do?',
      options: [
        'Only learn about science',
        'Explore new worlds and gain knowledge',
        'Improve math skills',
        'Learn to cook',
      ],
      correct: 'Explore new worlds and gain knowledge',
    },
    {
      text: 'Accessibility in education means ensuring that all students, regardless of their abilities, have equal opportunities to learn. This includes providing tools like text-to-speech software, adjustable text sizes, and alternative formats for content.',
      question: 'What is the main idea of this passage?',
      options: [
        'Technology is expensive',
        'All students should use the same tools',
        'Accessibility ensures equal learning opportunities',
        'Reading is difficult',
      ],
      correct: 'Accessibility ensures equal learning opportunities',
    },
  ];

  const current = passages[currentQuestion];

  const handleAnswerClick = (answer: string) => {
    setSelectedAnswer(answer);
    setShowResult(true);

    if (answer === current.correct) {
      setScore(score + 30);
      toast.success('Correct! +30 points');
    } else {
      toast.error('Incorrect. Try reading more carefully!');
    }
  };

  const handleNext = () => {
    if (currentQuestion < passages.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const handleReset = () => {
    setScore(0);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const progress = ((currentQuestion + 1) / passages.length) * 100;

  return (
    <div className="container py-8 md:py-12 max-w-4xl">
      <div className="mb-6">
        <Button variant="outline" onClick={onBack} className="mb-4">
          ← Back to Games
        </Button>
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold">Reading Speed Challenge</h1>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Score: {score}
            </Badge>
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {currentQuestion >= passages.length ? (
        <Card className="border-2 border-primary">
          <CardContent className="py-12 text-center">
            <Trophy className="h-16 w-16 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Challenge Complete!</h2>
            <p className="text-muted-foreground mb-6">
              You finished all passages! Final Score: {score}
            </p>
            <Button onClick={handleReset} size="lg">
              Play Again
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Passage {currentQuestion + 1} of {passages.length}</CardTitle>
              <CardDescription>Read carefully and answer the question</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-6 bg-muted/30 rounded-lg border border-border">
                <p className="text-lg leading-relaxed">{current.text}</p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-4">{current.question}</h3>
                <div className="space-y-3">
                  {current.options.map((option, index) => {
                    let variant: 'outline' | 'default' | 'destructive' = 'outline';
                    if (showResult && option === current.correct) {
                      variant = 'default';
                    } else if (showResult && option === selectedAnswer && option !== current.correct) {
                      variant = 'destructive';
                    }

                    return (
                      <Button
                        key={index}
                        variant={variant}
                        className="w-full justify-start text-left h-auto py-4 text-base"
                        onClick={() => handleAnswerClick(option)}
                        disabled={showResult}
                      >
                        {showResult && option === current.correct && (
                          <CheckCircle2 className="h-5 w-5 mr-2 flex-shrink-0" />
                        )}
                        {showResult && option === selectedAnswer && option !== current.correct && (
                          <XCircle className="h-5 w-5 mr-2 flex-shrink-0" />
                        )}
                        <span className="flex-1">{option}</span>
                      </Button>
                    );
                  })}
                </div>
              </div>

              {showResult && currentQuestion < passages.length - 1 && (
                <Button onClick={handleNext} size="lg" className="w-full">
                  Next Passage →
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
