import { useState } from "react";
import { Link } from "wouter";
import { useMutation, useQuery } from "@tanstack/react-query";
import { HandHeart, Gamepad2, Music, Megaphone, Lightbulb, BookOpen, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

type Submission = {
  id: number;
  title: string;
  content: string;
  activityType: string;
  submittedAt: string | null;
};

const CATEGORIES = [
  { type: "pray-along", label: "Prayers", noun: "prayer", icon: HandHeart, href: "/pray-along", titleHint: "Prayer request title", contentHint: "Share what you would like the community to pray about..." },
  { type: "testimony-along", label: "Testimonies", noun: "testimony", icon: Megaphone, href: "/testimony-along", titleHint: "Testimony title", contentHint: "Tell us what God has done..." },
  { type: "sing-along", label: "Songs", noun: "song", icon: Music, href: "/sing-along", titleHint: "Song title", contentHint: "Add lyrics, a link or a note about the song..." },
  { type: "game-along", label: "Games", noun: "game idea", icon: Gamepad2, href: "/game-along", titleHint: "Game idea title", contentHint: "Describe the game or trivia question..." },
  { type: "reflect-along", label: "Reflections", noun: "reflection", icon: Lightbulb, href: "/reflect-along", titleHint: "Reflection title", contentHint: "Write down what you are learning..." },
  { type: "read-along", label: "Reading", noun: "reading note", icon: BookOpen, href: "/read-along", titleHint: "Passage or book", contentHint: "Share a note on what you are reading..." },
] as const;

function Composer({ category }: { category: (typeof CATEGORIES)[number] }) {
  const { toast } = useToast();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const post = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/activity-submissions", { title: title.trim(), content: content.trim(), activityType: category.type });
    },
    onSuccess: () => {
      setTitle("");
      setContent("");
      queryClient.invalidateQueries({ queryKey: ["/api/my/submissions"] });
      toast({ title: "Posted", description: `Your ${category.noun} was saved to your dashboard.` });
    },
    onError: () => {
      toast({ title: "Could not post", description: "Please try again in a moment.", variant: "destructive" });
    },
  });

  const canSubmit = title.trim().length > 0 && content.trim().length > 0 && !post.isPending;

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        if (canSubmit) post.mutate();
      }}
    >
      <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={category.titleHint} maxLength={200} aria-label={category.titleHint} />
      <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder={category.contentHint} rows={3} maxLength={5000} aria-label={category.contentHint} />
      <div className="flex items-center justify-between gap-3">
        <Link href={category.href} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          Open {category.label.toLowerCase()} page <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
        <Button type="submit" disabled={!canSubmit}>
          {post.isPending ? "Posting..." : `Post ${category.noun}`}
        </Button>
      </div>
    </form>
  );
}

function PostList({ items, noun }: { items: Submission[]; noun: string }) {
  if (items.length === 0) {
    return <p className="text-sm text-muted-foreground py-4">You haven&apos;t posted a {noun} yet.</p>;
  }
  return (
    <ul className="divide-y">
      {items.map((item) => (
        <li key={item.id} className="py-3">
          <p className="font-medium">{item.title}</p>
          <p className="text-sm text-muted-foreground line-clamp-2 whitespace-pre-line">{item.content}</p>
          {item.submittedAt && (
            <p className="text-xs text-muted-foreground mt-1">{new Date(item.submittedAt).toLocaleDateString()}</p>
          )}
        </li>
      ))}
    </ul>
  );
}

export function MyContributions() {
  const { data: submissions = [] } = useQuery<Submission[]>({ queryKey: ["/api/my/submissions"] });

  return (
    <section className="space-y-4" aria-labelledby="contributions-heading">
      <h2 id="contributions-heading" className="text-2xl font-bold flex items-center gap-2">
        <HandHeart className="w-6 h-6 text-primary" /> My Contributions
      </h2>
      <div className="bg-card border rounded-2xl p-4 sm:p-6">
        <Tabs defaultValue={CATEGORIES[0].type}>
          <TabsList className="flex h-auto flex-wrap justify-start gap-1">
            {CATEGORIES.map((c) => {
              const count = submissions.filter((s) => s.activityType === c.type).length;
              return (
                <TabsTrigger key={c.type} value={c.type} className="gap-2">
                  <c.icon className="w-4 h-4" /> {c.label}
                  <span className="text-xs text-muted-foreground">{count}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>
          {CATEGORIES.map((c) => (
            <TabsContent key={c.type} value={c.type} className="space-y-6 pt-4">
              <Composer category={c} />
              <PostList items={submissions.filter((s) => s.activityType === c.type)} noun={c.noun} />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
