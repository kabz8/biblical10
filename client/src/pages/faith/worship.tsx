import { JoinButton } from "@/components/join-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Music, Play, Users, Heart, Star, BookOpen, Radio, Mic2, Globe, Clock } from "lucide-react";
import { useActionCTA } from "@/hooks/use-action-cta";

const liveStreams = [
  { time: "Sunday 10:00 AM", title: "Morning Worship Service", host: "BFC Worship Team", viewers: 1245, status: "Next Sunday" },
  { time: "Wednesday 7:00 PM", title: "Midweek Praise Night", host: "Sister Grace & Team", viewers: 567, status: "Wednesday" },
  { time: "Friday 8:00 PM", title: "Glory Night — Extended Worship", host: "Pastor Nathaniel", viewers: 892, status: "This Friday" },
];

const hymnLibrary = [
  { title: "How Great Thou Art", tradition: "Classic Hymn", era: "1885", theme: "Majesty of God" },
  { title: "Great Is Thy Faithfulness", tradition: "Classic Hymn", era: "1923", theme: "God's Faithfulness" },
  { title: "To God Be the Glory", tradition: "Gospel", era: "1875", theme: "Salvation" },
  { title: "It Is Well With My Soul", tradition: "Classic Hymn", era: "1873", theme: "Peace in Trials" },
  { title: "Way Maker", tradition: "Contemporary", era: "2016", theme: "God's Power" },
  { title: "Goodness of God", tradition: "Contemporary", era: "2018", theme: "Gratitude" },
];

const devotionals = [
  { day: "Today", scripture: "Psalm 100:1-5", title: "Enter His Courts with Praise", summary: "Discover why gratitude is the gateway to God's presence. When we offer thanksgiving, we position ourselves to receive all that God has for us." },
  { day: "Yesterday", scripture: "John 4:23-24", title: "Worship in Spirit and in Truth", summary: "Jesus defines authentic worship as going beyond outward ritual to an inner alignment with God's heart. What does this look like practically today?" },
  { day: "2 days ago", scripture: "Hebrews 13:15", title: "A Sacrifice of Praise", summary: "Even when circumstances are hard, our praise becomes a holy offering. This passage unlocks the power of worship as a spiritual weapon." },
];

const scriptureInsights = [
  { ref: "Psalm 22:3", text: '"You are holy, enthroned on the praises of Israel."', insight: "God inhabits our praises — worship is not just an expression, it's an invitation for His presence." },
  { ref: "Revelation 4:11", text: '"You are worthy, our Lord and God, to receive glory and honor and power."', insight: "Heavenly worship focuses on who God IS, not what He does. This transforms our earthly praise." },
  { ref: "Romans 12:1", text: '"Offer your bodies as a living sacrifice, holy and pleasing to God — this is true worship."', insight: "Biblical worship extends beyond songs into every area of life, including how we handle money." },
];

const stats = [
  { value: "12,450", label: "Community Members", color: "text-primary" },
  { value: "3", label: "Live Services/Week", color: "text-purple-600" },
  { value: "500+", label: "Hymns & Songs", color: "text-green-600" },
  { value: "47", label: "Countries Reached", color: "text-amber-600" },
];

export default function WorshipPage() {
  const { joinSession, startActivity, joinCommunity } = useActionCTA();

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-foreground text-background py-16 text-center">
        <div className="container mx-auto px-4">
          <Music className="w-14 h-14 text-primary mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Worship</h1>
          <p className="text-lg text-background/70 max-w-2xl mx-auto">
            Enter into God's presence through song, scripture, and community — experiencing the depths of biblical worship
          </p>
        </div>
      </section>

      {/* Stats */}
      <div className="border-b bg-muted/30 py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map(s => (
              <div key={s.label}><div className={`text-2xl font-bold ${s.color}`}>{s.value}</div><div className="text-xs text-muted-foreground">{s.label}</div></div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Worship Streams */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-2">Live Worship Services</h2>
          <p className="text-muted-foreground">Join our weekly live streams and worship together in real time</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {liveStreams.map((s) => (
            <Card key={s.title} className="border border-border/50 shadow-md hover:shadow-lg transition-shadow overflow-hidden">
              <div className="h-1 bg-primary" />
              <CardContent className="p-6 text-center">
                <Badge className="mb-4 bg-primary/10 text-primary border-0">{s.status}</Badge>
                <h3 className="font-bold text-lg mb-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">Led by {s.host}</p>
                <div className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground mb-1">
                  <Clock className="w-4 h-4" />{s.time}
                </div>
                <div className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground mb-5">
                  <Users className="w-4 h-4" />{s.viewers.toLocaleString()} attend
                </div>
                <JoinButton itemKey={s.title} className="w-full font-bold rounded-full">
                  <Play className="w-4 h-4 mr-2" />Join Worship
                </JoinButton>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Scripture Insights */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-2">Biblical Foundations of Worship</h2>
            <p className="text-muted-foreground">What does God's Word say about worship?</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {scriptureInsights.map((s) => (
              <Card key={s.ref} className="border border-border/50 shadow-sm">
                <CardContent className="p-6">
                  <p className="text-primary font-bold text-sm mb-3">{s.ref}</p>
                  <p className="text-sm italic text-foreground mb-4 leading-relaxed border-l-2 border-primary pl-3">{s.text}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.insight}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Devotionals */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-2">Daily Worship Devotionals</h2>
          <p className="text-muted-foreground">Short scripture-based reflections to fuel your daily praise</p>
        </div>
        <div className="max-w-3xl mx-auto space-y-5">
          {devotionals.map((d) => (
            <Card key={d.title} className="border border-border/50 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="min-w-[80px] text-center">
                    <div className="text-xs font-bold text-primary">{d.day}</div>
                    <div className="text-xs text-muted-foreground mt-1">{d.scripture}</div>
                  </div>
                  <div className="border-l pl-4 flex-1">
                    <h4 className="font-bold mb-2">{d.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{d.summary}</p>
                  </div>
                  <Button size="sm" variant="ghost" className="shrink-0 rounded-full" onClick={() => startActivity(d.title)}>
                    Read <Play className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Hymn Library */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-2">Hymn & Song Library</h2>
            <p className="text-muted-foreground">500+ songs from classic hymns to contemporary worship</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {hymnLibrary.map((hymn) => (
              <Card key={hymn.title} className="border border-border/50 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-bold">{hymn.title}</h4>
                      <p className="text-xs text-muted-foreground">{hymn.tradition} · {hymn.era}</p>
                    </div>
                    <Badge variant="outline" className="text-xs shrink-0">{hymn.theme}</Badge>
                  </div>
                  <Button size="sm" className="w-full mt-3 rounded-full font-bold" onClick={() => startActivity(hymn.title)}>
                    <Music className="w-3 h-3 mr-1" />Play & Worship
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outline" className="rounded-full px-8 font-bold" onClick={() => startActivity("Full Hymn Library")}>
              Browse All 500+ Songs
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white py-16 text-center">
        <div className="container mx-auto px-4">
          <Music className="w-10 h-10 mx-auto mb-4 opacity-80" />
          <h2 className="text-3xl font-bold mb-3">Worship Together, Grow Together</h2>
          <p className="text-white/75 max-w-xl mx-auto mb-8">Join thousands of believers lifting their voices to God. Worship is the foundation of everything we do here.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold px-10 rounded-full" onClick={joinCommunity}>Join the Community</Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold px-10 rounded-full" onClick={() => startActivity("Worship Resources")}>Explore Resources</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
