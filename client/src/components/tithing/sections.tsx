import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Coins, Package, Check, Music, BookOpen, Quote, HandHeart } from "lucide-react";
import { useActionCTA } from "@/hooks/use-action-cta";
import {
  biblicalTithing,
  beyondTen,
  testimonyGroups,
  givingSongs,
  scriptures,
  faqs,
  prayers,
} from "@/data/tithing";

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="text-center mb-10">
      <h2 className="text-3xl font-bold mb-2 text-balance">{title}</h2>
      <p className="text-muted-foreground text-pretty max-w-2xl mx-auto">{subtitle}</p>
    </div>
  );
}

export function BiblicalTithingSection() {
  const items = [
    { ...biblicalTithing.monetary, icon: Coins },
    { ...biblicalTithing.things, icon: Package },
  ];
  return (
    <section id="biblical-tithing" className="container mx-auto px-4 py-16 scroll-mt-32">
      <SectionHeading title="Biblical Tithing" subtitle="Returning the first tenth to God — in money and in kind" />
      <div className="grid md:grid-cols-2 gap-6">
        {items.map(({ title, summary, points, icon: Icon }) => (
          <Card key={title} className="border border-border/50 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-xl">{title}</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">{summary}</p>
              <ul className="flex flex-col gap-3">
                {points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm leading-relaxed">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function BeyondTenSection() {
  return (
    <section id="beyond-ten" className="bg-muted/30 py-16 scroll-mt-32">
      <div className="container mx-auto px-4">
        <SectionHeading title="Beyond 10%" subtitle="The tithe is where generosity begins, not where it ends" />
        <div className="grid md:grid-cols-2 gap-6">
          {beyondTen.map((b) => (
            <Card key={b.title} className="border border-border/50 shadow-sm">
              <CardContent className="p-6">
                <p className="text-primary font-bold text-sm mb-1">{b.verse}</p>
                <h3 className="font-bold text-xl mb-3">{b.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">{b.text}</p>
                <div className="flex flex-wrap gap-2">
                  {b.practices.map((p) => (
                    <Badge key={p} variant="outline" className="font-normal py-1">{p}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimoniesSection() {
  const tabs = [
    { value: "personal", label: "Personal", items: testimonyGroups.personal },
    { value: "family", label: "Family", items: testimonyGroups.family },
    { value: "church", label: "Church / Group", items: testimonyGroups.church },
  ];
  return (
    <section id="testimonies" className="container mx-auto px-4 py-16 scroll-mt-32">
      <SectionHeading title="Testimonies of Giving" subtitle="Stories of God's faithfulness from individuals, families, and congregations" />
      <Tabs defaultValue="personal" className="max-w-4xl mx-auto">
        <TabsList className="grid grid-cols-3 w-full mb-6">
          {tabs.map((t) => <TabsTrigger key={t.value} value={t.value}>{t.label}</TabsTrigger>)}
        </TabsList>
        {tabs.map((t) => (
          <TabsContent key={t.value} value={t.value}>
            <div className="grid md:grid-cols-2 gap-5">
              {t.items.map((s) => (
                <Card key={s.name} className="border border-border/50 shadow-sm">
                  <CardContent className="p-6">
                    <Quote className="w-6 h-6 text-primary/40 mb-3" aria-hidden="true" />
                    <p className="text-sm leading-relaxed mb-4">{s.story}</p>
                    <p className="font-bold text-sm">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.location}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

export function SongsSection() {
  const { startActivity } = useActionCTA();
  const groups = [
    { label: "Classic Hymns", items: givingSongs.hymns },
    { label: "Modern Worship Songs", items: givingSongs.worship },
  ];
  return (
    <section id="songs" className="bg-muted/30 py-16 scroll-mt-32">
      <div className="container mx-auto px-4">
        <SectionHeading title="Classic & Modern Worship Songs on Giving" subtitle="Sing your surrender — hymns and worship songs about giving our all to God" />
        <div className="grid lg:grid-cols-2 gap-8">
          {groups.map((g) => (
            <div key={g.label}>
              <h3 className="font-bold text-lg mb-4">{g.label}</h3>
              <div className="flex flex-col gap-3">
                {g.items.map((song) => (
                  <Card key={song.title} className="border border-border/50 shadow-sm">
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="font-bold">{song.title}</p>
                        <p className="text-xs text-muted-foreground">{song.author} · {song.year}</p>
                        <p className="text-sm italic text-muted-foreground mt-1">{`"${song.line}"`}</p>
                      </div>
                      <Button size="icon" variant="ghost" className="rounded-full shrink-0" aria-label={`Play ${song.title}`} onClick={() => startActivity(song.title)}>
                        <Music className="w-4 h-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ScripturesSection() {
  const filters = ["All", "Tithe", "Firstfruits", "Beyond"] as const;
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = filter === "All" ? scriptures : scriptures.filter((s) => s.theme === filter);
  return (
    <section id="scriptures" className="container mx-auto px-4 py-16 scroll-mt-32">
      <SectionHeading title="Scriptures on Tithing & Beyond" subtitle="What God's Word says about the tithe, firstfruits, and generous living" />
      <div className="flex flex-wrap justify-center gap-2 mb-8" role="group" aria-label="Filter scriptures">
        {filters.map((f) => (
          <Button key={f} size="sm" variant={filter === f ? "default" : "outline"} className="rounded-full" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f === "Beyond" ? "Beyond Tithing" : f}
          </Button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((s) => (
          <Card key={s.ref} className="border border-border/50 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-primary font-bold text-sm flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />{s.ref}
                </p>
                <Badge variant="outline" className="text-xs">{s.theme === "Beyond" ? "Beyond Tithing" : s.theme}</Badge>
              </div>
              <blockquote className="text-sm italic leading-relaxed">{`"${s.text}"`}</blockquote>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function QuestionsSection() {
  return (
    <section id="questions" className="bg-muted/30 py-16 scroll-mt-32">
      <div className="container mx-auto px-4">
        <SectionHeading title="Common Questions About Tithing & Offering" subtitle="Biblical answers to the questions believers ask most often" />
        <Accordion type="single" collapsible className="max-w-3xl mx-auto bg-background rounded-lg border px-6">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`} className={i === faqs.length - 1 ? "border-b-0" : ""}>
              <AccordionTrigger className="text-left font-bold">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function PrayersSection() {
  const { startActivity } = useActionCTA();
  return (
    <section id="prayers" className="container mx-auto px-4 py-16 scroll-mt-32">
      <SectionHeading title="Prayers & Intercessions for Giving" subtitle="Pray over your tithes, offerings, and the hearts of every giver" />
      <div className="grid md:grid-cols-2 gap-6">
        {prayers.map((p) => (
          <Card key={p.title} className="border border-border/50 shadow-sm">
            <CardContent className="p-6 flex flex-col h-full">
              <h3 className="font-bold text-lg mb-3">{p.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground flex-1">{p.text}</p>
              <Button size="sm" variant="outline" className="rounded-full mt-5 self-start" onClick={() => startActivity(p.title)}>
                <HandHeart className="w-4 h-4 mr-1.5" />Pray This
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
