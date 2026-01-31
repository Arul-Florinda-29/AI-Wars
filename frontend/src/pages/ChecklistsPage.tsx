import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle2, Plus, Trash2, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

interface Checklist {
  id: string;
  name: string;
  tasks: Task[];
}

const defaultChecklists: Checklist[] = [
  {
    id: 'daily-study',
    name: 'Daily Study Routine',
    tasks: [
      { id: '1', text: 'Warm-up reading (5 minutes)', completed: false },
      { id: '2', text: 'Practice with reading tool', completed: false },
      { id: '3', text: 'Take a short break', completed: false },
      { id: '4', text: 'Review and reflect', completed: false },
    ],
  },
  {
    id: 'weekly-goals',
    name: 'Weekly Reading Goals',
    tasks: [
      { id: '1', text: 'Read 3 articles', completed: false },
      { id: '2', text: 'Complete 2 reading games', completed: false },
      { id: '3', text: 'Practice word simplifier', completed: false },
      { id: '4', text: 'Use chunk mode for long text', completed: false },
      { id: '5', text: 'Record voice journal entry', completed: false },
    ],
  },
];

export default function ChecklistsPage() {
  const [checklists, setChecklists] = useState<Checklist[]>([]);
  const [newTaskText, setNewTaskText] = useState('');
  const [activeChecklist, setActiveChecklist] = useState<string>('daily-study');

  useEffect(() => {
    const saved = localStorage.getItem('checklists');
    if (saved) {
      setChecklists(JSON.parse(saved));
    } else {
      setChecklists(defaultChecklists);
    }
  }, []);

  const saveChecklists = (newChecklists: Checklist[]) => {
    setChecklists(newChecklists);
    localStorage.setItem('checklists', JSON.stringify(newChecklists));
  };

  const toggleTask = (checklistId: string, taskId: string) => {
    const newChecklists = checklists.map((checklist) => {
      if (checklist.id === checklistId) {
        const newTasks = checklist.tasks.map((task) => {
          if (task.id === taskId) {
            const newCompleted = !task.completed;
            if (newCompleted) {
              toast.success('Task completed! 🎉', {
                description: task.text,
              });
            }
            return { ...task, completed: newCompleted };
          }
          return task;
        });
        return { ...checklist, tasks: newTasks };
      }
      return checklist;
    });
    saveChecklists(newChecklists);
  };

  const addTask = (checklistId: string) => {
    if (!newTaskText.trim()) {
      toast.error('Please enter a task');
      return;
    }

    const newChecklists = checklists.map((checklist) => {
      if (checklist.id === checklistId) {
        return {
          ...checklist,
          tasks: [
            ...checklist.tasks,
            { id: Date.now().toString(), text: newTaskText, completed: false },
          ],
        };
      }
      return checklist;
    });

    saveChecklists(newChecklists);
    setNewTaskText('');
    toast.success('Task added!');
  };

  const deleteTask = (checklistId: string, taskId: string) => {
    const newChecklists = checklists.map((checklist) => {
      if (checklist.id === checklistId) {
        return {
          ...checklist,
          tasks: checklist.tasks.filter((task) => task.id !== taskId),
        };
      }
      return checklist;
    });
    saveChecklists(newChecklists);
    toast.info('Task deleted');
  };

  const resetChecklist = (checklistId: string) => {
    const newChecklists = checklists.map((checklist) => {
      if (checklist.id === checklistId) {
        return {
          ...checklist,
          tasks: checklist.tasks.map((task) => ({ ...task, completed: false })),
        };
      }
      return checklist;
    });
    saveChecklists(newChecklists);
    toast.info('Checklist reset');
  };

  const currentChecklist = checklists.find((c) => c.id === activeChecklist);
  const completedCount = currentChecklist?.tasks.filter((t) => t.completed).length || 0;
  const totalCount = currentChecklist?.tasks.length || 0;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="container py-8 md:py-12 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Interactive Workflow Checklists
        </h1>
        <p className="text-muted-foreground text-lg">
          Stay organized with daily study tasks and track your completion progress
        </p>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-primary/10 to-accent/5 mb-8">
        <div className="absolute inset-0 bg-[url('/assets/generated/checklist-interface.dim_600x400.svg')] opacity-10 bg-cover bg-center" />
        <div className="relative p-6">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-semibold">Today's Progress</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="h-3 bg-background/50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            <span className="text-sm font-medium">
              {completedCount}/{totalCount} completed
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {checklists.map((checklist) => (
            <Button
              key={checklist.id}
              variant={activeChecklist === checklist.id ? 'default' : 'outline'}
              onClick={() => setActiveChecklist(checklist.id)}
            >
              {checklist.name}
            </Button>
          ))}
        </div>

        {currentChecklist && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{currentChecklist.name}</CardTitle>
                  <CardDescription>
                    {completedCount} of {totalCount} tasks completed
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => resetChecklist(currentChecklist.id)}
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {currentChecklist.tasks.map((task) => (
                  <div
                    key={task.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                      task.completed
                        ? 'bg-primary/10 border-primary/30'
                        : 'bg-muted/30 border-border'
                    }`}
                  >
                    <Checkbox
                      checked={task.completed}
                      onCheckedChange={() => toggleTask(currentChecklist.id, task.id)}
                      className="h-5 w-5"
                    />
                    <span
                      className={`flex-1 ${
                        task.completed ? 'line-through text-muted-foreground' : ''
                      }`}
                    >
                      {task.text}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteTask(currentChecklist.id, task.id)}
                      className="h-8 w-8"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <Input
                  value={newTaskText}
                  onChange={(e) => setNewTaskText(e.target.value)}
                  placeholder="Add a new task..."
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      addTask(currentChecklist.id);
                    }
                  }}
                />
                <Button onClick={() => addTask(currentChecklist.id)} size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {progress === 100 && totalCount > 0 && (
          <Card className="bg-gradient-to-br from-primary/20 to-accent/10 border-primary/30">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-4xl mb-2">🎉</div>
                <h3 className="text-xl font-bold mb-2">Congratulations!</h3>
                <p className="text-muted-foreground">
                  You've completed all tasks in this checklist. Great work!
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
