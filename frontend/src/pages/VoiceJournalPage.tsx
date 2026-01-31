import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mic, Square, Play, Pause, Trash2, Save } from 'lucide-react';
import { toast } from 'sonner';

interface VoiceNote {
  id: string;
  title: string;
  date: Date;
  duration: number;
  audioUrl: string;
}

export default function VoiceJournalPage() {
  const [notes, setNotes] = useState<VoiceNote[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [currentTitle, setCurrentTitle] = useState('');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('voiceNotes');
    if (saved) {
      const parsed = JSON.parse(saved);
      setNotes(parsed.map((n: any) => ({ ...n, date: new Date(n.date) })));
    }
  }, []);

  const saveNotes = (newNotes: VoiceNote[]) => {
    setNotes(newNotes);
    localStorage.setItem('voiceNotes', JSON.stringify(newNotes));
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        
        const newNote: VoiceNote = {
          id: Date.now().toString(),
          title: currentTitle || `Recording ${notes.length + 1}`,
          date: new Date(),
          duration: recordingTime,
          audioUrl,
        };

        saveNotes([newNote, ...notes]);
        setCurrentTitle('');
        setRecordingTime(0);
        toast.success('Voice note saved!');
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } catch (error) {
      toast.error('Could not access microphone');
      console.error(error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach((track) => track.stop());
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const playNote = (note: VoiceNote) => {
    if (playingId === note.id) {
      audioRef.current?.pause();
      setPlayingId(null);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      const audio = new Audio(note.audioUrl);
      audioRef.current = audio;
      audio.play();
      setPlayingId(note.id);
      audio.onended = () => setPlayingId(null);
    }
  };

  const deleteNote = (id: string) => {
    if (confirm('Delete this voice note?')) {
      const newNotes = notes.filter((n) => n.id !== id);
      saveNotes(newNotes);
      if (playingId === id) {
        audioRef.current?.pause();
        setPlayingId(null);
      }
      toast.info('Voice note deleted');
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="container py-8 md:py-12 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Audio Notes & Voice Journals
        </h1>
        <p className="text-muted-foreground text-lg">
          Record your thoughts, reflections, and reading notes with voice recordings
        </p>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-primary/10 to-accent/5 mb-8">
        <div className="absolute inset-0 bg-[url('/assets/generated/voice-journal-interface.dim_600x400.svg')] opacity-10 bg-cover bg-center" />
        <div className="relative p-6">
          <p className="text-muted-foreground">
            Use voice notes to capture your reading reflections, book summaries, or any thoughts
            you want to remember. All recordings are stored locally in your browser.
          </p>
        </div>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Record New Note</CardTitle>
          <CardDescription>Give your recording a title and press record</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            value={currentTitle}
            onChange={(e) => setCurrentTitle(e.target.value)}
            placeholder="Note title (optional)"
            disabled={isRecording}
          />

          <div className="flex items-center gap-4">
            {!isRecording ? (
              <Button onClick={startRecording} className="gap-2 flex-1">
                <Mic className="h-4 w-4" />
                Start Recording
              </Button>
            ) : (
              <>
                <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-lg bg-destructive/10 border-2 border-destructive/30">
                  <div className="w-3 h-3 rounded-full bg-destructive animate-pulse" />
                  <span className="font-mono text-lg font-semibold">
                    {formatTime(recordingTime)}
                  </span>
                  <span className="text-sm text-muted-foreground">Recording...</span>
                </div>
                <Button onClick={stopRecording} variant="destructive" className="gap-2">
                  <Square className="h-4 w-4" />
                  Stop & Save
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Voice Notes</CardTitle>
          <CardDescription>
            {notes.length} {notes.length === 1 ? 'note' : 'notes'} saved
          </CardDescription>
        </CardHeader>
        <CardContent>
          {notes.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Mic className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No voice notes yet. Record your first one above!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="flex items-center gap-3 p-4 rounded-lg border bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => playNote(note)}
                    className={playingId === note.id ? 'bg-primary text-primary-foreground' : ''}
                  >
                    {playingId === note.id ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </Button>

                  <div className="flex-1">
                    <h4 className="font-semibold">{note.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {note.date.toLocaleDateString()} • {formatTime(note.duration)}
                    </p>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteNote(note.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
