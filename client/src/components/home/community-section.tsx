import { Link } from "wouter";
import { ArrowUpRight, BookOpen, Flame, HandHeart, Music, MessageCircleHeart, Puzzle, Users } from "lucide-react";

const ACTIVITIES = [
  { href: "/reading", title: "Bible Reading", body: "Daily plans that walk you through Scripture on provision and contentment.", Icon: BookOpen },
  { href: "/worship", title: "Worship", body: "Songs and reflections to begin and end your day in praise.", Icon: Music },
  { href: "/prayers", title: "Prayers", body: "Share requests and stand in agreement with believers around the world.", Icon: HandHeart },
  { href: "/meditation", title: "Meditation", body: "Quiet, guided time with a single verse to slow down and listen.", Icon: Flame },
  { href: "/testimonies", title: "Testimonies", body: "Real stories of debt paid off, needs met and lives changed.", Icon: MessageCircleHeart },
  { href: "/games", title: "Bible Games", body: "Quizzes and word searches to learn the Word with your family.", Icon: Puzzle },
];

const ALONG = [
  { href: "/pray-along", label: "Pray Along" },
  { href: "/sing-along", label: "Sing Along" },
  { href: "/read-along", label: "Read Along" },
  { href: "/meditate-along", label: "Meditate Along" },
  { href: "/testimony-along", label: "Testimony Along" },
  { href: "/game-along", label: "Game Along" },
];

export function CommunitySection() {
  return (
    <section id="community" aria-labelledby="community-heading" className="py-20 md:py-28 bg-muted/60 scroll-mt-20">
      <div className="container mx-auto px-4 flex flex-col gap-12">
        <div className="flex flex-col gap-3 max-w-2xl">
          <p className="text-sm font-medium tracking-widest uppercase text-primary">Community</p>
          <h2 id="community-heading" className="text-4xl md:text-5xl font-black tracking-tight text-balance">
            Money habits change faster when your heart is fed.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Free faith activities for every member, whether you are enrolled in a course or not.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border">
          {ACTIVITIES.map(({ href, title, body, Icon }) => (
            <li key={href} className="bg-card">
              <Link href={href} className="group flex flex-col gap-4 p-7 h-full hover:bg-accent transition-colors">
                <div className="flex items-center justify-between">
                  <Icon className="w-6 h-6 text-primary" aria-hidden="true" />
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex flex-col lg:flex-row lg:items-center gap-6 rounded-2xl bg-ink text-ink-foreground p-8 md:p-10">
          <div className="flex items-start gap-4 lg:max-w-sm">
            <Users className="w-6 h-6 text-primary shrink-0 mt-1" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-bold">Do it together, live</h3>
              <p className="text-sm text-ink-muted leading-relaxed">Join scheduled sessions and follow along with others in real time.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 lg:ml-auto">
            {ALONG.map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className="h-10 px-4 inline-flex items-center rounded-full border border-ink-foreground/20 text-sm font-medium hover:bg-primary hover:border-primary hover:text-primary-foreground transition-colors"
              >
                {a.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function GivingBand() {
  return (
    <section aria-labelledby="giving-heading" className="py-20 md:py-24">
      <div className="container mx-auto px-4 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="flex flex-col gap-4 max-w-2xl">
          <h2 id="giving-heading" className="text-3xl md:text-4xl font-black tracking-tight text-balance">
            {'"Bring ye all the tithes into the storehouse… and prove me now herewith."'}
          </h2>
          <p className="text-muted-foreground">Malachi 3:10</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Link href="/tithing" className="h-12 px-7 inline-flex items-center justify-center whitespace-nowrap rounded-full bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors">
            Understand tithing
          </Link>
          <Link href="/donate" className="h-12 px-7 inline-flex items-center justify-center whitespace-nowrap rounded-full border font-bold hover:bg-accent transition-colors">
            Support the ministry
          </Link>
        </div>
      </div>
    </section>
  );
}
