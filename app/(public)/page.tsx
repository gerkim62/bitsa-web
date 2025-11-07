import { ArrowRight, BookOpen, Calendar, Image, Phone, Users, Code2 } from 'lucide-react';
import Link from 'next/link';
import { QuickLinkCard } from '@/features/landing/components/quick-link-card';
import { HeroParticles } from '@/features/landing/components/hero-particles';
import AuthDialog from '@/features/auth/components/auth-dialog';
import { Button } from '@/components/ui/button';
import { EventCard } from '@/features/events/components/event-card';
import CTASection from '@/features/landing/components/cta-section';

export default function IndexPage() {
  // Simulated data - replace with actual data fetching
  const recentBlog = {
    title: "Getting Started with Cloud Computing",
    excerpt: "Discover the fundamentals of cloud computing and how it's transforming the IT landscape. Learn about major platforms and career opportunities...",
    slug: "cloud-computing-101"
  };

  const upcomingEvent = {
    id: 1,
    name: "Tech Innovation Workshop",
    description: "Join us for an interactive workshop on emerging technologies and innovation in IT.",
    date: new Date("2025-12-15T14:00:00"),
    attendeesCount: null,
    images: []
  };

  // Set to null to test empty state
  const hasBlog = recentBlog;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b">
        {/* Particle Canvas Background */}
        <HeroParticles />

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-7xl z-10">
          <div className="text-center space-y-6 md:space-y-8">
            {/* Title */}
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
                <span className="block mb-3 bg-linear-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
                  Empowering; Inspiring
                </span>
                <span className="block bg-linear-to-r from-primary via-primary to-primary/80 bg-clip-text text-transparent drop-shadow-lg">
                  BIT Students
                </span>
              </h1>
              <div className="flex items-center justify-center gap-3 animate-pulse">
                <div className="h-px w-12 md:w-16 bg-linear-to-r from-transparent via-primary/50 to-transparent" />
                <Code2 className="w-5 h-5 md:w-6 md:h-6 text-primary animate-in zoom-in duration-500 delay-700" />
                <div className="h-px w-12 md:w-16 bg-linear-to-r from-transparent via-primary/50 to-transparent" />
              </div>
              <p className="text-xl md:text-2xl lg:text-3xl font-semibold text-foreground/80 tracking-wide animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                Learn. Create. Lead. <span className="text-primary">Together.</span>
              </p>
            </div>

            {/* Subtitle */}
            <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              Connecting, inspiring, and supporting IT students at{' '}
              <span className="text-primary font-semibold">UEAB</span>.
              Building the next generation of tech leaders.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
              <AuthDialog>
                <Button size="lg" className="text-base px-8 py-6 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                  Get Started
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </AuthDialog>
              <Button 
                variant="outline" 
                size="lg"
                className="text-base px-8 py-6 rounded-xl border-2 hover:bg-accent/50 hover:border-primary/50 transition-all"
                asChild
              >
                <Link href="/events">
                  Explore Events
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Overview Grid */}
      <section className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-7xl">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Quick Access
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore everything BITSA has to offer
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <QuickLinkCard
            icon={<BookOpen className="w-6 h-6" />}
            title="Blogs"
            description="Read latest articles"
            pattern="dots"
            href="/blog"
          />
          <QuickLinkCard
            icon={<Calendar className="w-6 h-6" />}
            title="Events"
            description="Upcoming activities"
            pattern="grid"
            href="/events"
          />
          <QuickLinkCard
            icon={<Image className="w-6 h-6" aria-label="Gallery icon" />}
            title="Gallery"
            description="View photos, moments."
            pattern="diagonal"
            href="/gallery"
          />
          <QuickLinkCard
            icon={<Phone className="w-6 h-6" />}
            title="Contact"
            description="Get in touch with us."
            pattern="circles"
            href="/contact-us"
          />
        </div>
      </section>

      {/* Latest Blogs */}
      <section className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-7xl bg-muted/30">
        <div className="flex items-center justify-between mb-12 md:mb-14">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3">Latest Blogs</h2>
            <p className="text-muted-foreground text-lg">Stay updated with our latest insights</p>
          </div>
          <Button variant="ghost" className="gap-2 group hidden sm:flex" asChild>
            <Link href="/blog">
              View All 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        {hasBlog ? (
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            <div className="group relative bg-card backdrop-blur-sm rounded-2xl shadow-md border hover:shadow-xl transition-all duration-300 overflow-hidden">
              {/* Decorative gradient overlay */}
              <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              
              <div className="h-56 bg-muted relative overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-primary/5"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <BookOpen className="w-20 h-20 text-primary/30 group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
              <div className="p-6 relative">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {recentBlog.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3 leading-relaxed">
                  {recentBlog.excerpt}
                </p>
                <Button variant="ghost" className="gap-2 group/btn text-primary p-0 h-auto hover:bg-transparent font-semibold" asChild>
                  <Link href={`/blog/${recentBlog.slug}`}>
                    Read More 
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-card backdrop-blur-sm rounded-2xl shadow-md border p-16 text-center">
            <div className="inline-block p-4 bg-muted rounded-full mb-6">
              <BookOpen className="w-16 h-16 text-muted-foreground/40" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-foreground">
              No Recent Blogs
            </h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Check back soon for the latest articles and insights from the BITSA community.
            </p>
          </div>
        )}
        
        <div className="mt-8 text-center sm:hidden">
          <Button variant="ghost" className="gap-2 group" asChild>
            <Link href="/blog">
              View All Blogs
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Latest Events */}
      <section className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-7xl">
        <div className="flex items-center justify-between mb-12 md:mb-14">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3">Upcoming Events</h2>
            <p className="text-muted-foreground text-lg">Don&apos;t miss out on our exciting events</p>
          </div>
          <Button variant="ghost" className="gap-2 group hidden sm:flex" asChild>
            <Link href="/events">
              View All 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          <EventCard event={upcomingEvent} />
        </div>
        
        <div className="mt-8 text-center sm:hidden">
          <Button variant="ghost" className="gap-2 group" asChild>
            <Link href="/events">
              View All Events
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Join BITSA CTA Banner */}
    <CTASection />
    </div>
  );
}