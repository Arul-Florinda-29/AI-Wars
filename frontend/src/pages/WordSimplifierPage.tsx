import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Volume2, Lightbulb, BookOpen } from 'lucide-react';
import { toast } from 'sonner';
import React from 'react';

const wordDictionary: Record<string, { synonym: string; icon: string }> = {
  difficult: { synonym: 'hard', icon: '💪' },
  enormous: { synonym: 'huge', icon: '🏔️' },
  magnificent: { synonym: 'great', icon: '⭐' },
  comprehend: { synonym: 'understand', icon: '🧠' },
  utilize: { synonym: 'use', icon: '🔧' },
  acquire: { synonym: 'get', icon: '📦' },
  demonstrate: { synonym: 'show', icon: '👉' },
  sufficient: { synonym: 'enough', icon: '✅' },
  commence: { synonym: 'start', icon: '🚀' },
  terminate: { synonym: 'end', icon: '🏁' },
  facilitate: { synonym: 'help', icon: '🤝' },
  accomplish: { synonym: 'do', icon: '✔️' },
  investigate: { synonym: 'look into', icon: '🔍' },
  collaborate: { synonym: 'work together', icon: '👥' },
  extraordinary: { synonym: 'amazing', icon: '🌟' },
};

export default function WordSimplifierPage() {
  const [text, setText] = useState('');
  const [processedText, setProcessedText] = useState<React.ReactElement[]>([]);

  const processText = () => {
    if (!text.trim()) {
      toast.error('Please enter some text first');
      return;
    }

    const words = text.split(/(\s+)/);
    const elements = words.map((word, index) => {
      const cleanWord = word.toLowerCase().replace(/[.,!?;:]/g, '');
      const simplification = wordDictionary[cleanWord];

      if (simplification) {
        return (
          <span
            key={index}
            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-primary/20 hover:bg-primary/30 cursor-pointer transition-colors group relative"
            onClick={() => handleWordClick(cleanWord, simplification)}
          >
            <span className="font-medium">{word}</span>
            <span className="text-lg">{simplification.icon}</span>
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground px-2 py-1 rounded text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-border shadow-lg">
              {simplification.synonym}
            </span>
          </span>
        );
      }

      return <span key={index}>{word}</span>;
    });

    setProcessedText(elements);
    toast.success('Text processed! Click highlighted words to simplify them.');
  };

  const handleWordClick = (word: string, simplification: { synonym: string; icon: string }) => {
    // Speak the word
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }

    toast.info(`"${word}" means "${simplification.synonym}" ${simplification.icon}`);
  };

  const speakWord = (word: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    } else {
      toast.error('Text-to-speech not supported in your browser');
    }
  };

  return (
    <div className="container py-8 md:py-12 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Word Simplifier Tool
        </h1>
        <p className="text-muted-foreground text-lg">
          Click on difficult words to see easier synonyms and hear their pronunciation
        </p>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-primary/10 to-accent/5 mb-8">
        <div className="absolute inset-0 bg-[url('/assets/generated/word-simplifier-hero.dim_600x400.svg')] opacity-10 bg-cover bg-center" />
        <div className="relative p-6">
          <div className="flex items-center gap-3 mb-4">
            <Lightbulb className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-semibold">How It Works</h2>
          </div>
          <p className="text-muted-foreground">
            Type or paste text below, then click "Process Text". Difficult words will be highlighted.
            Click any highlighted word to see a simpler synonym and hear how it's pronounced!
          </p>
        </div>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Enter Your Text
            </CardTitle>
            <CardDescription>Type or paste text containing difficult words</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Try typing: 'The enormous elephant was magnificent. I wanted to comprehend how it could utilize its trunk to acquire food.'"
              className="min-h-[150px] text-base"
            />
            <Button onClick={processText} className="w-full gap-2">
              <Lightbulb className="h-4 w-4" />
              Process Text
            </Button>
          </CardContent>
        </Card>

        {processedText.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Volume2 className="h-5 w-5" />
                Simplified Text
              </CardTitle>
              <CardDescription>
                Click on highlighted words to see simpler alternatives and hear pronunciation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 rounded-lg bg-muted/50 text-lg leading-relaxed">
                {processedText}
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="bg-gradient-to-br from-primary/5 to-accent/5">
          <CardHeader>
            <CardTitle>Available Simplified Words</CardTitle>
            <CardDescription>Words currently in our simplification dictionary</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {Object.entries(wordDictionary).map(([word, data]) => (
                <Button
                  key={word}
                  variant="outline"
                  className="justify-start gap-2 h-auto py-3"
                  onClick={() => speakWord(word)}
                >
                  <span className="text-lg">{data.icon}</span>
                  <div className="text-left">
                    <div className="font-semibold">{word}</div>
                    <div className="text-xs text-muted-foreground">= {data.synonym}</div>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
