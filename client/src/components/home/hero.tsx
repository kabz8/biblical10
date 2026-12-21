import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@assets/7323_1752152530250-30yzAfBJ_1772459664361.jpg";

export function Hero() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="container mx-auto px-4 pt-14 pb-20 md:pt-20 md:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 flex flex-col gap-8"
        >
          <p className="text-sm font-medium tracking-widest uppercase text-primary">
            Faith-based financial discipleship
          </p>
          <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tighter text-balance">
            Steward what God has placed in your hands.
          </h1>
          <p className="text-lg text-ink-muted leading-relaxed max-w-xl text-pretty">
            Practical courses on budgeting, debt freedom, investing and generosity, taught from Scripture.
            Then grow alongside a community that worships, prays and studies the Word together.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="#courses">
              <Button size="lg" className="w-full sm:w-auto h-13 rounded-full px-8 text-base font-bold">
                Browse courses <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
            <a href="#community">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-13 rounded-full px-8 text-base font-bold bg-transparent border-ink-foreground/25 text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"
              >
                Join the community
              </Button>
            </a>
          </div>
        </motion.div>

        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-5 flex flex-col gap-5"
        >
          <img
            src={heroImg}
            alt="Open Bible beside a notebook used for planning finances"
            className="w-full aspect-[4/5] object-cover rounded-3xl"
          />
          <blockquote className="border-l-2 border-primary pl-5">
            <p className="text-lg leading-relaxed text-ink-foreground text-pretty">
              {'"Moreover it is required in stewards, that a man be found faithful."'}
            </p>
            <cite className="not-italic text-sm text-ink-muted">1 Corinthians 4:2</cite>
          </blockquote>
        </motion.figure>
      </div>
    </section>
  );
}

export function Pillars() {
  const pillars = [
    {
      title: "Learn",
      body: "Self-paced video courses that turn biblical principles into a budget, a debt plan and a giving strategy.",
      href: "#courses",
      cta: "See the courses",
    },
    {
      title: "Grow",
      body: "Daily reading, worship, meditation and prayer to keep your heart anchored while your habits change.",
      href: "#community",
      cta: "Explore faith activities",
    },
    {
      title: "Give",
      body: "Understand tithing and offerings, and practise generosity with joy rather than obligation.",
      href: "/tithing",
      cta: "Learn about tithing",
    },
  ];

  return (
    <section aria-labelledby="pillars-heading" className="border-b">
      <h2 id="pillars-heading" className="sr-only">What we offer</h2>
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3">
        {pillars.map((p) => (
          <div key={p.title} className="flex flex-col gap-3 py-10 md:px-8 first:md:pl-0 border-b md:border-b-0 md:border-l first:md:border-l-0 last:border-b-0">
            <h3 className="text-2xl font-black">{p.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{p.body}</p>
            <Link href={p.href} className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline underline-offset-4">
              {p.cta} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
