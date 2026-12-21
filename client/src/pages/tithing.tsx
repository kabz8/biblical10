import { Coins } from "lucide-react";
import { tithingSections } from "@/data/tithing";
import {
  BiblicalTithingSection,
  BeyondTenSection,
  TestimoniesSection,
  SongsSection,
  ScripturesSection,
  QuestionsSection,
  PrayersSection,
} from "@/components/tithing/sections";
import { ConversationSection } from "@/components/tithing/conversation-section";

export default function TithingPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="bg-foreground text-background py-16 text-center">
        <div className="container mx-auto px-4">
          <Coins className="w-14 h-14 text-primary mx-auto mb-4" aria-hidden="true" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Tithing & Giving</h1>
          <p className="text-lg text-background/70 max-w-2xl mx-auto text-pretty">
            Discover the biblical tithe, the joy of giving beyond 10%, and the faithfulness of God through scripture, song, testimony, and prayer
          </p>
        </div>
      </section>

      <nav aria-label="Tithing sections" className="sticky top-20 z-40 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 flex gap-2 overflow-x-auto py-3">
          {tithingSections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-sm font-bold text-muted-foreground hover:text-primary whitespace-nowrap px-3 py-1.5 rounded-full hover:bg-muted transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      <BiblicalTithingSection />
      <BeyondTenSection />
      <TestimoniesSection />
      <SongsSection />
      <ScripturesSection />
      <QuestionsSection />
      <PrayersSection />
      <ConversationSection />
    </div>
  );
}
