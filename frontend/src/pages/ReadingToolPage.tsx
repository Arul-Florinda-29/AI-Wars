import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Volume2, VolumeX, Mic, MicOff, Pause, Play, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

export default function ReadingToolPage() {
  // Text-to-Speech state
  const [text, setText] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speechRate, setSpeechRate] = useState([1]);
  const [speechPitch, setSpeechPitch] = useState([1]);

  // Speech-to-Text state
  const [transcript, setTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcriptPiece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcriptPiece + ' ';
          } else {
            interimTranscript += transcriptPiece;
          }
        }

        setTranscript((prev) => prev + finalTranscript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        toast.error('Speech recognition error: ' + event.error);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  // Text-to-Speech functions
  const handleSpeak = () => {
    if (!text.trim()) {
      toast.error('Please enter some text to read');
      return;
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = speechRate[0];
      utterance.pitch = speechPitch[0];

      utterance.onstart = () => {
        setIsSpeaking(true);
        setIsPaused(false);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        toast.error('Error reading text');
      };

      window.speechSynthesis.speak(utterance);
    } else {
      toast.error('Text-to-speech is not supported in your browser');
    }
  };

  const handlePause = () => {
    if ('speechSynthesis' in window) {
      if (isPaused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
      } else {
        window.speechSynthesis.pause();
        setIsPaused(true);
      }
    }
  };

  const handleStop = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
    }
  };

  // Speech-to-Text functions
  const handleStartListening = () => {
    if (!recognitionRef.current) {
      toast.error('Speech recognition is not supported in your browser');
      return;
    }

    try {
      recognitionRef.current.start();
      setIsListening(true);
      toast.success('Listening... Speak now');
    } catch (error) {
      console.error('Error starting recognition:', error);
      toast.error('Could not start listening');
    }
  };

  const handleStopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const handleClearTranscript = () => {
    setTranscript('');
    toast.success('Transcript cleared');
  };

  return (
    <div className="container py-8 md:py-12 max-w-5xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Reading Tools</h1>
        <p className="text-muted-foreground text-lg">
          Convert text to speech or speech to text with our powerful accessibility tools
        </p>
      </div>

      <Tabs defaultValue="text-to-speech" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="text-to-speech" className="gap-2">
            <Volume2 className="h-4 w-4" />
            Text-to-Speech
          </TabsTrigger>
          <TabsTrigger value="speech-to-text" className="gap-2">
            <Mic className="h-4 w-4" />
            Speech-to-Text
          </TabsTrigger>
        </TabsList>

        {/* Text-to-Speech Tab */}
        <TabsContent value="text-to-speech">
          <Card className="border-2">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-chart-1/20 flex items-center justify-center">
                  <Volume2 className="h-5 w-5 text-chart-1" />
                </div>
                <div>
                  <CardTitle>Text-to-Speech</CardTitle>
                  <CardDescription>Type or paste text to have it read aloud</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="text-input" className="text-base font-medium">
                  Enter Text
                </Label>
                <Textarea
                  id="text-input"
                  placeholder="Type or paste your text here..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="min-h-[200px] text-lg resize-none"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label className="text-sm font-medium">
                    Speech Rate: {speechRate[0].toFixed(1)}x
                  </Label>
                  <Slider
                    value={speechRate}
                    onValueChange={setSpeechRate}
                    min={0.5}
                    max={2}
                    step={0.1}
                    className="w-full"
                  />
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-medium">
                    Pitch: {speechPitch[0].toFixed(1)}
                  </Label>
                  <Slider
                    value={speechPitch}
                    onValueChange={setSpeechPitch}
                    min={0.5}
                    max={2}
                    step={0.1}
                    className="w-full"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {!isSpeaking ? (
                  <Button onClick={handleSpeak} size="lg" className="gap-2">
                    <Play className="h-5 w-5" />
                    Read Aloud
                  </Button>
                ) : (
                  <>
                    <Button onClick={handlePause} size="lg" variant="secondary" className="gap-2">
                      {isPaused ? (
                        <>
                          <Play className="h-5 w-5" />
                          Resume
                        </>
                      ) : (
                        <>
                          <Pause className="h-5 w-5" />
                          Pause
                        </>
                      )}
                    </Button>
                    <Button onClick={handleStop} size="lg" variant="destructive" className="gap-2">
                      <VolumeX className="h-5 w-5" />
                      Stop
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Speech-to-Text Tab */}
        <TabsContent value="speech-to-text">
          <Card className="border-2">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-chart-2/20 flex items-center justify-center">
                  <Mic className="h-5 w-5 text-chart-2" />
                </div>
                <div>
                  <CardTitle>Speech-to-Text</CardTitle>
                  <CardDescription>Speak and see your words appear on screen</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="transcript-output" className="text-base font-medium">
                  Transcript
                </Label>
                <Textarea
                  id="transcript-output"
                  placeholder="Your spoken words will appear here..."
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  className="min-h-[200px] text-lg resize-none"
                />
              </div>

              {isListening && (
                <div className="flex items-center gap-3 p-4 rounded-lg bg-chart-2/10 border border-chart-2/30">
                  <div className="relative">
                    <Mic className="h-6 w-6 text-chart-2" />
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-chart-2 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-chart-2"></span>
                    </span>
                  </div>
                  <span className="text-sm font-medium text-chart-2">Listening...</span>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                {!isListening ? (
                  <Button onClick={handleStartListening} size="lg" className="gap-2">
                    <Mic className="h-5 w-5" />
                    Start Listening
                  </Button>
                ) : (
                  <Button
                    onClick={handleStopListening}
                    size="lg"
                    variant="destructive"
                    className="gap-2"
                  >
                    <MicOff className="h-5 w-5" />
                    Stop Listening
                  </Button>
                )}
                <Button
                  onClick={handleClearTranscript}
                  size="lg"
                  variant="outline"
                  className="gap-2"
                  disabled={!transcript}
                >
                  <RotateCcw className="h-5 w-5" />
                  Clear
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Info Cards */}
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <Card className="bg-gradient-to-br from-chart-1/10 to-background border-chart-1/30">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <img
                src="/assets/generated/text-to-speech-icon.dim_200x200.svg"
                alt="Text to Speech"
                className="w-12 h-12 rounded-lg object-cover"
              />
              Text-to-Speech Tips
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Adjust speech rate for comfortable listening</p>
            <p>• Use pause to take breaks during long texts</p>
            <p>• Experiment with pitch for different voices</p>
            <p>• Works great for proofreading your writing</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-chart-2/10 to-background border-chart-2/30">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <img
                src="/assets/generated/speech-to-text-icon.dim_200x200.svg"
                alt="Speech to Text"
                className="w-12 h-12 rounded-lg object-cover"
              />
              Speech-to-Text Tips
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>• Speak clearly and at a moderate pace</p>
            <p>• Use a quiet environment for best results</p>
            <p>• Say punctuation marks for better formatting</p>
            <p>• Edit the transcript after speaking if needed</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
