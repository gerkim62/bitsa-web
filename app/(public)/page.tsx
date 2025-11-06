import { ArrowRight, BookOpen, Calendar, Image, Phone, Sparkles, Users, Code2 } from 'lucide-react';
import { QuickLinkCard } from '@/features/landing/components/quick-link-card';
import AuthDialog from '@/features/auth/components/auth-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function IndexPage() {
  // Simulated data - replace with actual data fetching
  const recentBlog = {
    title: "Getting Started with Cloud Computing",
    excerpt: "Discover the fundamentals of cloud computing and how it's transforming the IT landscape. Learn about major platforms and career opportunities...",
    slug: "cloud-computing-101"
  };

  const upcomingEvent = {
    name: "Tech Innovation Workshop",
    date: "December 15, 2025",
    time: "2:00 PM",
    id: "tech-workshop-2025"
  };

  // Set to null to test empty state
  const hasBlog = recentBlog;

  return (
    <div className="min-h-screen bg-background">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-primary/5 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-br from-primary/8 via-background to-secondary/8 border-b border-border/50">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/8 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl" />
        </div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-7xl">
          <div className="text-center space-y-8">
            {/* Badge */}
            <div className="inline-block">
              <Badge variant="secondary" className="text-sm px-6 py-2.5 gap-2">
                <Sparkles className="w-4 h-4" />
                Welcome to BITSA
              </Badge>
            </div>

            {/* Title */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Empowering
                </span>
                <span className="text-primary"> IT Students</span>
              </h1>
              <div className="flex items-center justify-center gap-3">
                <div className="h-px w-12 bg-linear-to-r from-transparent to-border" />
                <Code2 className="w-5 h-5 text-primary animate-pulse" />
                <div className="h-px w-12 bg-linear-to-l from-transparent to-border" />
              </div>
            </div>

            {/* Subtitle */}
            <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Connecting, inspiring, and supporting IT students at 
              <span className="text-primary font-semibold"> UEAB</span>.
              Building the next generation of tech leaders.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <AuthDialog>
                <Button size="lg" className="text-base px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all">
                  Get Started
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </AuthDialog>
              <Button 
                variant="outline" 
                size="lg"
                className="text-base px-8 py-6 rounded-xl border-2 hover:bg-primary/5 transition-all"
              >
                Explore Events
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Overview Grid */}
      <section className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Quick Access
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
      <section className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 max-w-7xl">
        <div className="flex items-center justify-between mb-10 md:mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Latest Blogs</h2>
            <div className="w-16 h-1 bg-primary rounded-full"></div>
          </div>
          <Button variant="ghost" className="gap-2 group">
            View All 
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {hasBlog ? (
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            <div className="group relative bg-card backdrop-blur-sm rounded-3xl shadow-xl border hover:shadow-2xl transition-all duration-200 overflow-hidden">
              {/* Decorative gradient border effect */}
              <div className="absolute inset-0 rounded-3xl bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 -z-10"></div>
              
              <div className="h-48 bg-muted relative overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-primary/5"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <BookOpen className="w-16 h-16 text-primary opacity-20 group-hover:scale-110 transition-transform" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {recentBlog.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {recentBlog.excerpt}
                </p>
                <Button variant="ghost" className="gap-2 group/btn text-primary p-0 h-auto hover:bg-transparent">
                  Read More 
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-card backdrop-blur-sm rounded-3xl shadow-xl border p-12 text-center">
            <BookOpen className="w-16 h-16 text-muted-foreground opacity-30 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-3 text-muted-foreground">
              No Recent Blogs
            </h3>
            <p className="text-muted-foreground">
              Check back soon for the latest articles and insights from the BITSA community.
            </p>
          </div>
        )}
      </section>

      {/* Latest Events */}
      <section className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 max-w-7xl">
        <div className="flex items-center justify-between mb-10 md:mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Upcoming Events</h2>
            <div className="w-16 h-1 bg-primary rounded-full"></div>
          </div>
          <Button variant="ghost" className="gap-2 group">
            View All 
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          <div className="group relative bg-card backdrop-blur-sm rounded-3xl shadow-xl border hover:shadow-2xl transition-all duration-200 overflow-hidden">
            {/* Decorative gradient border effect */}
            <div className="absolute inset-0 rounded-3xl bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 -z-10"></div>
            
            <div className="h-48 bg-muted relative overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-primary/30"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Calendar className="w-20 h-20 text-primary opacity-20 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-muted-foreground mb-3 text-sm">
                <Calendar className="w-4 h-4" />
                <span>{upcomingEvent.date} • {upcomingEvent.time}</span>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                {upcomingEvent.name}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                Join us for an interactive workshop on emerging technologies and innovation in IT.
              </p>
              <Button variant="ghost" className="gap-2 group/btn text-primary p-0 h-auto hover:bg-transparent">
                View Details 
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Join BITSA CTA Banner */}
      <section className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 max-w-7xl">
        <div className="relative bg-primary rounded-3xl shadow-2xl overflow-hidden border">
          {/* Decorative background */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 bg-primary-foreground rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-primary-foreground rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative px-6 sm:px-10 py-12 md:py-16 text-center">
            <div className="inline-block p-4 bg-primary-foreground/10 rounded-2xl shadow-lg mb-6">
              <Users className="w-12 h-12 md:w-16 md:h-16 text-primary-foreground" />
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              Join the BITSA Community
            </h2>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Sign in to access member-exclusive events, articles, and updates. Connect with fellow IT enthusiasts today.
            </p>
            <AuthDialog>
              <Button 
                size="lg" 
                variant="secondary"
                className="text-base px-10 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                Sign In Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </AuthDialog>
          </div>
        </div>
      </section>
    </div>
  );
}