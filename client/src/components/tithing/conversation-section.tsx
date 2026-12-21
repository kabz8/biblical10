import { FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export function ConversationSection() {
  const { toast } = useToast();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = new FormData(form).get("name");
    toast({
      title: "Request received",
      description: `Thank you${name ? `, ${name}` : ""}. A pastor or financial mentor will reach out to schedule your conversation.`,
    });
    form.reset();
  };

  return (
    <section id="conversation" className="bg-primary text-primary-foreground py-16 scroll-mt-32">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <MessageCircle className="w-10 h-10 mb-4 opacity-80" aria-hidden="true" />
          <h2 className="text-3xl font-bold mb-3 text-balance">One-to-One Conversation About Tithes</h2>
          <p className="opacity-80 leading-relaxed max-w-lg">
            Have a personal question about tithing, offerings, or giving in a difficult season? Request a private, confidential conversation with a pastor or biblical finance mentor.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="bg-background text-foreground rounded-xl p-6 shadow-lg flex flex-col gap-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="conv-name">Name</Label>
              <Input id="conv-name" name="name" required maxLength={100} autoComplete="name" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="conv-email">Email</Label>
              <Input id="conv-email" name="email" type="email" required maxLength={200} autoComplete="email" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="conv-question">Your question</Label>
            <Textarea id="conv-question" name="question" required rows={4} maxLength={2000} placeholder="e.g. How do I start tithing while paying off debt?" />
          </div>
          <Button type="submit" className="rounded-full font-bold">Request a Conversation</Button>
        </form>
      </div>
    </section>
  );
}
