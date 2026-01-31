import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { ChevronLeft, ChevronRight, Play, Pause, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';

export default function ChunkModePage() {
  const [text, setText] = useState('');
  const [chunks, setChunks] = useState<string[]>([]);
  const [currentChunk, setCurrentChunk] = useState(0);
  const [chunkSize, setChunkSize] = useState(5);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [autoPlayInterval, setAutoPlayInterval] = useState<NodeJS.Timeout | null>(null);

  const processText = () => {
    if (!text.trim()) {
      toast.error('Please enter some text first');
      return;
    }

    const words = text.split(/\s+/);
    const newChunks: string[] = [];

    for (let i = 0; i < words.length; i += chunkSize) {
      newChunks.push(words.slice(i, i + chunkSize).join(' '));
    }

    setChunks(newChunks);
    setCurrentChunk(0);
    setIsAutoPlaying(false);
    if (autoPlayInterval) clearInterval(autoPlayInterval);
    toast.success(`Text split into ${newChunks.length} chunks`);
  };

  const nextChunk = () => {
    if (currentChunk < chunks.length - 1) {
      setCurrentChunk(currentChunk + 1);
    } else {
      setIsAutoPlaying(false);
      if (autoPlayInterval) clearInterval(autoPlayInterval);
      toast.info('Reached the end');
    }
  };

  const prevChunk = () => {
    if (currentChunk > 0) {
      setCurrentChunk(currentChunk - 1);
    }
  };

  const toggleAutoPlay = () => {
    if (isAutoPlaying) {
      setIsAutoPlaying(false);
      if (autoPlayInterval) clearInterval(autoPlayInterval);
    } else {
      setIsAutoPlaying(true);
      const interval = setInterval(() => {
        setCurrentChunk((prev) => {
          if (prev < chunks.length - 1) {
            return prev + 1;
          } else {
            setIsAutoPlaying(false);
            if (autoPlayInterval) clearInterval(autoPlayInterval);
            return prev;
          }
        });
      }, 2000);
      setAutoPlayInterval(interval);
    }
  };

  const reset = () => {
    setCurrentChunk(0);
    setIsAutoPlaying(false);
    if (autoPlayInterval) clearInterval(autoPlayInterval);
  };

  return (
    <div className="container py-8 md:py-12 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Highlight & Chunk Mode
        </h1>
        <p className="text-muted-foreground text-lg">
          Break text into smaller chunks and focus on one section at a time
        </p>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-primary/10 to-accent/5 mb-8">
        <div className="absolute inset-0 bg-[url('/assets/generated/chunk-mode-visual.dim_600x400.svg')] opacity-10 bg-cover bg-center" />
        <div className="relative p-6">
          <p className="text-muted-foreground">
            This tool helps improve reading focus by breaking text into manageable chunks.
            Adjust the chunk size and navigate through the text one section at a time.
          </p>
        </div>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Enter Your Text</CardTitle>
            <CardDescription>Type or paste the text you want to read in chunks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste a long paragraph or article here. The text will be broken into smaller, easier-to-read chunks..."
              className="min-h-[150px] text-base"
            />
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Chunk Size: {chunkSize} words</label>
              </div>
              <Slider
                value={[chunkSize]}
                onValueChange={(value) => setChunkSize(value[0])}
                min={3}
                max={15}
                step={1}
                className="w-full"
              />
            </div>

            <Button onClick={processText} className="w-full">
              Process Text into Chunks
            </Button>
          </CardContent>
        </Card>

        {chunks.length > 0 && (
          <>
            <Card>
              <CardHeader>
                <CardTitle>Reading View</CardTitle>
                <CardDescription>
                  Chunk {currentChunk + 1} of {chunks.length}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="min-h-[200px] flex items-center justify-center p-8 rounded-lg bg-gradient-to-br from-primary/10 to-accent/5 border-2 border-primary/20">
                  <p className="text-2xl md:text-3xl font-medium text-center leading-relaxed">
                    {chunks[currentChunk]}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prevChunk}
                    disabled={currentChunk === 0}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={reset}
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>

                  <Button
                    variant={isAutoPlaying ? 'default' : 'outline'}
                    size="icon"
                    onClick={toggleAutoPlay}
                  >
                    {isAutoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={nextChunk}
                    disabled={currentChunk === chunks.length - 1}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Progress</span>
                    <span>{Math.round(((currentChunk + 1) / chunks.length) * 100)}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all duration-300"
                      style={{ width: `${((currentChunk + 1) / chunks.length) * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
