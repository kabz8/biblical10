import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useTranslation } from 'react-i18next';
import { Moon, Sun, Globe, LogOut, LayoutDashboard, ChevronDown, Mail, Phone, Facebook, Twitter, Instagram, Youtube, Menu } from 'lucide-react';
import { useTheme } from '@/hooks/use-theme';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import logoPng from "@assets/logo_1772459405886.png";

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'sw', label: 'Swahili' },
  { code: 'fr', label: 'Français' },
  { code: 'ar', label: 'العربية' },
  { code: 'pt', label: 'Português' },
];

const FAITH_LINKS = [
  { href: '/worship', label: 'Worship' },
  { href: '/reading', label: 'Bible Reading' },
  { href: '/reflection', label: 'Reflection' },
  { href: '/prayers', label: 'Prayers' },
  { href: '/testimonies', label: 'Testimonies' },
  { href: '/games', label: 'Bible Games' },
];

const ALONG_LINKS = [
  { href: '/pray-along', label: 'Pray Along' },
  { href: '/sing-along', label: 'Sing Along' },
  { href: '/read-along', label: 'Read Along' },
  { href: '/reflect-along', label: 'Reflect Along' },
  { href: '/testimony-along', label: 'Testimony Along' },
  { href: '/game-along', label: 'Game Along' },
];

const navLinkClass = (active: boolean) =>
  `text-sm font-medium transition-colors whitespace-nowrap ${active ? 'text-ink-foreground' : 'text-ink-muted hover:text-ink-foreground'}`;

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation();
  const { theme, setTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    // Every route change starts at the top, unless linking to an in-page anchor.
    const hash = window.location.hash;
    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView();
      });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [location]);

  const toggleLang = (lng: string) => i18n.changeLanguage(lng);
  const currentLang = LANGUAGES.find((l) => l.code === i18n.language)?.label ?? 'English';

  const ActivityMenu = ({ label, items }: { label: string; items: { href: string; label: string }[] }) => (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-ink-muted hover:text-ink-foreground transition-colors outline-none whitespace-nowrap">
        {label} <ChevronDown className="w-3.5 h-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-52">
        {items.map((item) => (
          <Link key={item.href} href={item.href}>
            <DropdownMenuItem className="cursor-pointer">{item.label}</DropdownMenuItem>
          </Link>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-primary/25">
      <header className="sticky top-0 z-50 w-full bg-ink text-ink-foreground border-b border-ink-foreground/10">
        <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center shrink-0">
            <img src={logoPng} alt="Biblical Financial Courses — home" className="h-10 md:h-12 w-auto" />
          </Link>

          <nav aria-label="Main" className="hidden lg:flex items-center gap-7">
            <Link href="/#courses" className={navLinkClass(false)}>Courses</Link>
            <ActivityMenu label="Faith" items={FAITH_LINKS} />
            <ActivityMenu label="Do it together" items={ALONG_LINKS} />
            <Link href="/tithing" className={navLinkClass(location === '/tithing')}>Tithing</Link>
            <Link href="/donate" className={navLinkClass(location === '/donate')}>Donate</Link>
          </nav>

          <div className="flex items-center gap-1 md:gap-2">
            <div className="hidden sm:flex items-center gap-1">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-1.5 px-2 h-9 text-ink-muted hover:text-ink-foreground hover:bg-ink-foreground/10">
                    <Globe className="w-4 h-4" />
                    <span className="hidden xl:inline">{currentLang}</span>
                    <span className="sr-only xl:hidden">Change language</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {LANGUAGES.map((l) => (
                    <DropdownMenuItem key={l.code} onClick={() => toggleLang(l.code)}>{l.label}</DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                variant="ghost"
                size="icon"
                aria-label="Toggle color theme"
                className="rounded-full h-9 w-9 text-ink-muted hover:text-ink-foreground hover:bg-ink-foreground/10"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </Button>
            </div>

            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="rounded-full gap-2 pl-1.5 pr-2 h-9 hover:bg-ink-foreground/10">
                    <img
                      src={user?.profileImageUrl || `https://ui-avatars.com/api/?name=${user?.firstName || 'U'}&background=a8744a&color=fff`}
                      alt=""
                      className="w-7 h-7 rounded-full"
                    />
                    <span className="sr-only">Account menu</span>
                    <ChevronDown className="w-3.5 h-3.5 text-ink-muted" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <Link href="/dashboard">
                    <DropdownMenuItem className="cursor-pointer">
                      <LayoutDashboard className="w-4 h-4 mr-2" />
                      My learning
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => logout()} className="text-destructive cursor-pointer">
                    <LogOut className="w-4 h-4 mr-2" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/auth">
                <Button className="rounded-full font-bold text-sm h-9 px-5">Sign in</Button>
              </Link>
            )}

            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu" className="lg:hidden h-9 w-9 text-ink-foreground hover:bg-ink-foreground/10">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[360px] overflow-y-auto bg-ink text-ink-foreground border-ink-foreground/10">
                <SheetHeader className="text-left pb-4">
                  <SheetTitle>
                    <img src={logoPng} alt="Biblical Financial Courses" className="h-9 w-auto" />
                  </SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile" className="flex flex-col gap-8 mt-4">
                  <div className="flex flex-col gap-3">
                    <Link href="/#courses" className="text-lg font-bold">Courses</Link>
                    <Link href="/tithing" className="text-lg font-bold">Tithing</Link>
                    <Link href="/donate" className="text-lg font-bold">Donate</Link>
                  </div>
                  <MobileGroup title="Faith" items={FAITH_LINKS} />
                  <MobileGroup title="Do it together" items={ALONG_LINKS} />
                  <div className="flex flex-col gap-3 pt-6 border-t border-ink-foreground/10">
                    <div className="flex items-center justify-between text-sm text-ink-muted">
                      <span>Appearance</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Toggle color theme"
                        className="rounded-full h-8 w-8 text-ink-foreground hover:bg-ink-foreground/10"
                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                      >
                        {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                      </Button>
                    </div>
                    <span className="text-sm text-ink-muted">Language</span>
                    <div className="grid grid-cols-2 gap-2">
                      {LANGUAGES.map((l) => (
                        <button
                          key={l.code}
                          onClick={() => toggleLang(l.code)}
                          className={`h-9 rounded-lg text-sm font-medium transition-colors ${i18n.language === l.code ? 'bg-primary text-primary-foreground' : 'bg-ink-foreground/5 text-ink-foreground hover:bg-ink-foreground/10'}`}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-ink text-ink-foreground">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 flex flex-col gap-6">
              <img src={logoPng} alt="Biblical Financial Courses" className="h-12 w-auto self-start" />
              <p className="text-ink-muted text-sm leading-relaxed max-w-xs">
                Practical, Scripture-rooted courses on money, and a community that worships, prays and grows together.
              </p>
              <div className="flex items-center gap-4">
                {[
                  { Icon: Facebook, label: 'Facebook' },
                  { Icon: Twitter, label: 'Twitter' },
                  { Icon: Instagram, label: 'Instagram' },
                  { Icon: Youtube, label: 'YouTube' },
                ].map(({ Icon, label }) => (
                  <a key={label} href="#" aria-label={label} className="text-ink-muted hover:text-primary transition-colors">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <FooterColumn className="lg:col-span-2" title="Learn" items={[
              { href: '/#courses', label: 'All courses' },
              { href: '/dashboard', label: 'My learning' },
              { href: '/tithing', label: 'Tithing & giving' },
              { href: '/donate', label: 'Donate' },
            ]} />
            <FooterColumn className="lg:col-span-2" title="Faith" items={FAITH_LINKS} />
            <FooterColumn className="lg:col-span-2" title="Together" items={ALONG_LINKS.slice(0, 4)} />

            <div className="lg:col-span-2 flex flex-col gap-4">
              <h2 className="text-sm font-bold uppercase tracking-widest text-ink-muted">Contact</h2>
              <a href="mailto:info@biblicalfinancialcourses.com" className="flex items-start gap-2 text-sm hover:text-primary transition-colors break-all">
                <Mail className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                info@biblicalfinancialcourses.com
              </a>
              <a href="tel:+16513489258" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                <Phone className="w-4 h-4 shrink-0 text-primary" />
                +1 (651) 348-9258
              </a>
            </div>
          </div>

          <form
            className="mt-14 pt-10 border-t border-ink-foreground/10 flex flex-col md:flex-row md:items-center justify-between gap-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <h2 className="text-lg font-bold">Weekly devotional & money tip</h2>
              <p className="text-sm text-ink-muted leading-relaxed">One short email every Sunday. Unsubscribe anytime.</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@example.com"
                className="h-11 w-full md:w-72 rounded-full bg-ink-foreground/5 border border-ink-foreground/15 px-5 text-sm text-ink-foreground placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button type="submit" className="h-11 rounded-full px-6 font-bold">Subscribe</Button>
            </div>
          </form>

          <p className="mt-10 text-xs text-ink-muted">
            © {new Date().getFullYear()} Biblical Financial Courses. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function MobileGroup({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs font-bold uppercase tracking-widest text-ink-muted">{title}</span>
      {items.map((item) => (
        <Link key={item.href} href={item.href} className="text-base text-ink-foreground/90 hover:text-primary">
          {item.label}
        </Link>
      ))}
    </div>
  );
}

function FooterColumn({ title, items, className = '' }: { title: string; items: { href: string; label: string }[]; className?: string }) {
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      <h2 className="text-sm font-bold uppercase tracking-widest text-ink-muted">{title}</h2>
      <ul className="flex flex-col gap-3 text-sm">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="hover:text-primary transition-colors">{item.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
