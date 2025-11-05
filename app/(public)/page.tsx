import { ArrowRight, BookOpen, Calendar, Image, Phone, Sparkles, Users } from 'lucide-react';
import { QuickLinkCard } from '@/features/landing/components/quick-link-card';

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
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 bg-linear-to-br from-primary/90 to-primary"></div>

        <div className="relative max-w-6xl mx-auto px-6 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-primary-foreground/20">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Welcome to BITSA</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Empowering IT Students
          </h1>

          <p className="text-xl md:text-2xl mb-10 text-primary-foreground/90 max-w-2xl mx-auto">
            Connecting, inspiring, and supporting IT students at UEAB.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary-foreground text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-foreground/90 transition-all hover:scale-105 shadow-lg">
              Sign In
            </button>
            <button className="bg-transparent border-2 border-primary-foreground text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-foreground/10 transition-all">
              Explore Events
            </button>
          </div>
        </div>
      </section>

      {/* Quick Overview Grid */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <QuickLinkCard
            icon={<BookOpen className="w-6 h-6" />}
            title="Blogs"
            description="Read latest articles"
            pattern="dots"
          />
          <QuickLinkCard
            icon={<Calendar className="w-6 h-6" />}
            title="Events"
            description="Upcoming activities"
            pattern="grid"
          />
          <QuickLinkCard
            icon={<Image className="w-6 h-6" aria-label="Gallery icon" />}
            title="Gallery"
            description="Browse moments"
            pattern="diagonal"
          />
          <QuickLinkCard
            icon={<Phone className="w-6 h-6" />}
            title="Contact"
            description="Get in touch"
            pattern="circles"
          />
        </div>
      </section>

      {/* Featured Content */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-foreground mb-10 text-center">Featured Content</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Recent Blog Highlight */}
          {hasBlog ? (
            <div className="group bg-card text-card-foreground rounded-xl shadow-lg border hover:shadow-2xl transition-all overflow-hidden">
              <div className="h-48 bg-muted relative overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-primary/5"></div>
                <div className="absolute bottom-4 left-4">
                  <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                    RECENT BLOG
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {recentBlog.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {recentBlog.excerpt}
                </p>
                <button className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                  Read More <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-card text-card-foreground rounded-xl shadow-lg border overflow-hidden">
              <div className="h-48 bg-muted relative overflow-hidden flex items-center justify-center">
                <BookOpen className="w-16 h-16 text-muted-foreground opacity-30" />
              </div>
              <div className="p-6">
                <div className="text-sm text-muted-foreground font-semibold mb-2">RECENT BLOG</div>
                <h3 className="text-2xl font-bold mb-3 text-muted-foreground">
                  No Recent Blogs
                </h3>
                <p className="text-muted-foreground mb-4">
                  Check back soon for the latest articles and insights from the BITSA community.
                </p>
                <button className="text-muted-foreground font-semibold flex items-center gap-2 cursor-not-allowed opacity-50">
                  Coming Soon
                </button>
              </div>
            </div>
          )}

          {/* Upcoming Event Preview */}
          <div className="group bg-card text-card-foreground rounded-xl shadow-lg border hover:shadow-2xl transition-all overflow-hidden">
            <div className="h-48 bg-muted relative overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-primary/30"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Calendar className="w-20 h-20 text-primary opacity-20 group-hover:scale-110 transition-transform" />
              </div>
              <div className="absolute bottom-4 left-4">
                <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                  UPCOMING EVENT
                </div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                {upcomingEvent.name}
              </h3>
              <div className="flex items-center gap-2 text-muted-foreground mb-4">
                <Calendar className="w-4 h-4" />
                <span>{upcomingEvent.date} • {upcomingEvent.time}</span>
              </div>
              <p className="text-muted-foreground mb-4">
                Join us for an interactive workshop on emerging technologies and innovation in IT.
              </p>
              <button className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                View Details <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Join BITSA CTA Banner */}
      <section className="max-w-6xl mx-auto px-6 py-16 mb-16">
        <div className="bg-primary text-primary-foreground rounded-2xl shadow-2xl overflow-hidden border relative">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 bg-primary-foreground rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-primary-foreground rounded-full blur-3xl"></div>
          </div>
          <div className="relative px-8 py-16 text-center">
            <Users className="w-16 h-16 mx-auto mb-6 opacity-90" />
            <h2 className="text-4xl font-bold mb-4">Join the BITSA Community</h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Sign in to access member-exclusive events, articles, and updates.
            </p>
            <button className="bg-primary-foreground text-primary px-10 py-4 rounded-lg font-bold text-lg hover:bg-primary-foreground/90 transition-all hover:scale-105 shadow-lg inline-flex items-center gap-2">
              Sign In <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}