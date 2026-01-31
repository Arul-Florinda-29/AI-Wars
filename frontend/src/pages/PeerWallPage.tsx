import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { MessageSquare, ThumbsUp, CheckCircle, XCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';

interface Post {
  id: string;
  author: string;
  content: string;
  date: Date;
  approved: boolean;
  pending: boolean;
  likes: number;
}

export default function PeerWallPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('peerWallPosts');
    if (saved) {
      const parsed = JSON.parse(saved);
      setPosts(parsed.map((p: any) => ({ ...p, date: new Date(p.date) })));
    }

    const savedAdmin = localStorage.getItem('peerWallAdmin');
    setIsAdmin(savedAdmin === 'true');
  }, []);

  const savePosts = (newPosts: Post[]) => {
    setPosts(newPosts);
    localStorage.setItem('peerWallPosts', JSON.stringify(newPosts));
  };

  const submitPost = () => {
    if (!newPostContent.trim() || !authorName.trim()) {
      toast.error('Please fill in both name and message');
      return;
    }

    const newPost: Post = {
      id: Date.now().toString(),
      author: authorName,
      content: newPostContent,
      date: new Date(),
      approved: false,
      pending: true,
      likes: 0,
    };

    savePosts([newPost, ...posts]);
    setNewPostContent('');
    toast.success('Post submitted for review!');
  };

  const approvePost = (id: string) => {
    const newPosts = posts.map((p) =>
      p.id === id ? { ...p, approved: true, pending: false } : p
    );
    savePosts(newPosts);
    toast.success('Post approved!');
  };

  const rejectPost = (id: string) => {
    const newPosts = posts.filter((p) => p.id !== id);
    savePosts(newPosts);
    toast.info('Post rejected');
  };

  const likePost = (id: string) => {
    const newPosts = posts.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p));
    savePosts(newPosts);
  };

  const toggleAdmin = () => {
    const newAdmin = !isAdmin;
    setIsAdmin(newAdmin);
    localStorage.setItem('peerWallAdmin', newAdmin.toString());
    toast.info(newAdmin ? 'Admin mode enabled' : 'Admin mode disabled');
  };

  const approvedPosts = posts.filter((p) => p.approved);
  const pendingPosts = posts.filter((p) => p.pending);

  return (
    <div className="container py-8 md:py-12 max-w-5xl">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Peer Support Wall
            </h1>
            <p className="text-muted-foreground text-lg">
              Share your reading success stories and tips with the community
            </p>
          </div>
          <Button variant="outline" onClick={toggleAdmin}>
            {isAdmin ? 'Disable' : 'Enable'} Admin Mode
          </Button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-primary/10 to-accent/5 mb-8">
        <div className="absolute inset-0 bg-[url('/assets/generated/peer-support-wall.dim_600x400.svg')] opacity-10 bg-cover bg-center" />
        <div className="relative p-6">
          <div className="flex items-center gap-3 mb-3">
            <MessageSquare className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-semibold">Community Guidelines</h2>
          </div>
          <p className="text-muted-foreground">
            Share positive experiences, helpful tips, and encouragement. All posts are reviewed
            before appearing on the wall.
          </p>
        </div>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Share Your Story</CardTitle>
            <CardDescription>Post a tip or success story to inspire others</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Your name"
            />
            <Textarea
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              placeholder="Share your reading success story, helpful tip, or words of encouragement..."
              className="min-h-[120px]"
            />
            <Button onClick={submitPost} className="w-full gap-2">
              <MessageSquare className="h-4 w-4" />
              Submit Post
            </Button>
          </CardContent>
        </Card>

        {isAdmin && pendingPosts.length > 0 && (
          <Card className="border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Pending Approval ({pendingPosts.length})
              </CardTitle>
              <CardDescription>Review and moderate community posts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {pendingPosts.map((post) => (
                <div key={post.id} className="p-4 rounded-lg border-2 border-primary/30 bg-primary/5">
                  <div className="flex items-start gap-3 mb-3">
                    <Avatar>
                      <AvatarFallback>{post.author[0].toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold">{post.author}</span>
                        <Badge variant="outline">Pending</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {post.date.toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <p className="mb-4">{post.content}</p>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => approvePost(post.id)}
                      variant="default"
                      size="sm"
                      className="gap-2"
                    >
                      <CheckCircle className="h-4 w-4" />
                      Approve
                    </Button>
                    <Button
                      onClick={() => rejectPost(post.id)}
                      variant="destructive"
                      size="sm"
                      className="gap-2"
                    >
                      <XCircle className="h-4 w-4" />
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Community Posts</CardTitle>
            <CardDescription>
              {approvedPosts.length} approved {approvedPosts.length === 1 ? 'post' : 'posts'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {approvedPosts.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No posts yet. Be the first to share your story!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {approvedPosts.map((post) => (
                  <div key={post.id} className="p-4 rounded-lg border bg-muted/30">
                    <div className="flex items-start gap-3 mb-3">
                      <Avatar>
                        <AvatarFallback>{post.author[0].toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold">{post.author}</span>
                          <Badge variant="secondary">Approved</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {post.date.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <p className="mb-3">{post.content}</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => likePost(post.id)}
                      className="gap-2"
                    >
                      <ThumbsUp className="h-4 w-4" />
                      {post.likes > 0 && <span>{post.likes}</span>}
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
