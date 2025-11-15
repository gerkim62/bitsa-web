import { ArrowRight, BookOpen, Calendar, Phone, Code2, ImageIcon, Bell } from 'lucide-react';
import Link from 'next/link';
import { QuickLinkCard } from '@/features/landing/components/quick-link-card';
import { HeroParticles } from '@/features/landing/components/hero-particles';
import AuthDialog from '@/features/auth/components/auth-dialog';
import { Button } from '@/components/ui/button';
import { SignedOut } from '@/features/auth/components';
import { EventCard } from '@/features/events/components/event-card';
import CTASection from '@/features/landing/components/cta-section';
import { getLatestArticles } from '@/features/blog/server/get-latest-articles';

export const dynamic = "force-dynamic";
import { ArticleCard } from '@/features/blog/components/article-card';
import { getFeaturedEvent } from '@/features/events/server/get-featured-event';
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent } from '@/components/ui/empty';

export default async function IndexPage() {
  const result = await getLatestArticles({ limit: 3 });
  const latestArticles = result?.data?.success ? result.data.payload : [];

  const featuredEventResult = await getFeaturedEvent({});
  const upcomingEvent = featuredEventResult?.data?.success ? featuredEventResult.data.payload : null;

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
              <SignedOut>
                <AuthDialog>
                  <Button size="lg" className="text-base px-8 py-6 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                    Login or Signup
                  </Button>
                </AuthDialog>
              </SignedOut>
              <Button
                variant="outline"
                size="lg"
                className="text-base px-8 py-6 rounded-xl border-2 border-primary/30 bg-linear-to-r from-background via-background/95 to-background hover:from-primary/5 hover:via-primary/10 hover:to-primary/5 hover:border-primary/60 shadow-md hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group"
                asChild
              >
                <Link href="/events" className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-300" />
                  Explore Events
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Section - Completely Redesigned */}
      <section className="relative py-10 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {/* Section header */}
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 relative">
              <span className="bg-linear-to-r from-primary via-chart-2  to-primary bg-clip-text text-transparent">
                Quick
              </span>{' '}
              <span className="text-foreground relative">
                Access
                <div className="absolute -bottom-1 left-0 right-0 h-1 bg-linear-to-r from-primary/20 via-chart-2/20 to-primary/20 rounded-full"></div>
              </span>
            </h2>
        </div>

          {/* Cards grid - Responsive layout that always looks great */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {/* First row - 3 cards */}
            <QuickLinkCard
              icon={<BookOpen className="w-6 h-6" />}
              title="Blogs"
              description="Dive into insightful articles, tutorials, and stories from our community members."
              gradient="from-blue-500 to-cyan-500"
              href="/blog"
              index={0}
            />
            <QuickLinkCard
              icon={<Calendar className="w-6 h-6" />}
              title="Events"
              description="Join workshops, hackathons, and networking sessions designed for growth."
              gradient="from-purple-500 to-pink-500"
              href="/events"
              index={1}
            />
            <QuickLinkCard
              icon={<ImageIcon className="w-6 h-6" />}
              title="Gallery"
              description="Relive memorable moments captured during our events and activities."
              gradient="from-pink-500 to-rose-500"
              href="/gallery"
              index={2}
            />

            {/* Second row - 2 cards centered */}
            <div className="md:col-span-2 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 md:max-w-4xl md:mx-auto">
              <QuickLinkCard
                icon={<Bell className="w-6 h-6" />}
                title="Announcements"
                description="Stay informed with the latest updates, news, and important notices."
                gradient="from-emerald-500 to-teal-500"
                href="/announcements"
                index={3}
              />
              <QuickLinkCard
                icon={<Phone className="w-6 h-6" />}
                title="Contact"
                description="Have questions? Reach out to us and we'll get back to you promptly."
                gradient="from-orange-500 to-amber-500"
                href="/contact-us"
                index={4}
              />
            </div>
          </div>

          {/* Optional CTA at the bottom */}
          <div className="mt-16 text-center">
            <p className="text-muted-foreground text-sm">
              Can&apos;t find what you&apos;re looking for?{' '}
              <Link href="/contact-us" className="text-primary font-medium hover:underline">
                get in touch
              </Link>
            </p>
          </div>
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
          {upcomingEvent ? (
            <EventCard event={upcomingEvent} />
          ) : (
              <div className="md:col-span-3">
                <Empty className="bg-linear-to-br from-muted/20 via-background to-muted/20 border-2 border-dashed border-primary/20 shadow-lg backdrop-blur-sm">
                  <EmptyHeader>
                    <EmptyMedia variant="icon" className="bg-linear-to-br from-primary/10 to-primary/5 border border-primary/20">
                      <Calendar className="w-8 h-8 text-primary" />
                    </EmptyMedia>
                    <EmptyTitle className="text-2xl font-bold bg-linear-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                      No Upcoming Events
                    </EmptyTitle>
                    <EmptyDescription className="text-base max-w-md">
                      Check back later for exciting events and workshops from the BITSA community.
                    </EmptyDescription>
                  </EmptyHeader>
                  <EmptyContent>
                    <Button asChild size="lg" className="font-semibold bg-linear-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-md hover:shadow-lg transition-all duration-300">
                      <Link href="/events">
                        View All Events
                      </Link>
                    </Button>
                  </EmptyContent>
                </Empty>
            </div>
          )}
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

        {latestArticles.length > 0 ? (
          <div className="grid gap-6 lg:gap-8">
            {latestArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="bg-card backdrop-blur-sm rounded-2xl shadow-md border p-6 text-center">
            <div className="inline-block p-4 bg-muted rounded-full mb-6">
              <BookOpen className="w-16 h-16 text-muted-foreground/40" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-foreground">
              No Recent Blogs
            </h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                Be part of something new. Share your knowledge, experiences, and ideas with the BITSA community.
            </p>
              <Button asChild size="lg" className="font-semibold">
                <Link href="/write">
                  Write Your First Post
                </Link>
              </Button>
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

      {/* Join BITSA CTA Banner */}
      <CTASection />
    </div>
  );
}