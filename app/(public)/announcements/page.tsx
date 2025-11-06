import { getAnnouncements } from '@/features/announcements/server/get-announcements';
import { AnnouncementModal } from '@/features/announcements/components/announcement-modal';
import { Badge } from '@/components/ui/badge';
import { CalendarDays, Megaphone, Clock, ChevronRight } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default async function AnnouncementsPage() {
  const announcements = await getAnnouncements();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-br from-primary/8 via-background to-secondary/8 border-b border-border/50">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/8 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        </div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 max-w-7xl">
          <div className="text-center space-y-6">
            <div className="inline-block">
              <Badge variant="secondary" className="text-sm px-6 py-2.5 gap-2">
                <Megaphone className="w-4 h-4" />
                Latest Updates
              </Badge>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                <span className="bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Announcements
                </span>
              </h1>
              <div className="flex items-center justify-center gap-3">
                <div className="h-px w-12 bg-linear-to-r from-transparent to-border" />
                <Megaphone className="w-5 h-5 text-primary animate-pulse" />
                <div className="h-px w-12 bg-linear-to-l from-transparent to-border" />
              </div>
            </div>

            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Stay informed with the latest news and updates from BITSA
            </p>
          </div>
        </div>
      </section>

      {/* Announcements List */}
      <section className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 max-w-5xl">
        {announcements.length > 0 ? (
          <div className="space-y-4">
            {announcements.map((announcement, index) => (
              <AnnouncementModal key={announcement.id} announcement={announcement}>
                <div 
                  className="group relative cursor-pointer overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-forwards"
                  style={{ 
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  {/* Animated gradient border effect */}
                  <div className="absolute inset-0 bg-linear-to-r from-primary/20 via-secondary/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl blur-sm" />
                  
                  {/* Main content container */}
                  <div className="relative bg-background border border-border/60 rounded-xl overflow-hidden transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 active:scale-[0.99]">
                    {/* Accent bar with gradient */}
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-linear-to-b from-primary via-primary/80 to-primary/60 group-hover:w-1.5 transition-all duration-300" />
                    
                    {/* Corner accent */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-primary/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Content */}
                    <div className="relative p-5 md:p-6 pl-6 md:pl-8">
                      {/* Header section */}
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1 min-w-0">
                          {/* Title with icon */}
                          <div className="flex items-center gap-3 mb-2">
                            <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                              <Megaphone className="w-5 h-5 text-primary" />
                            </div>
                            <h3 className="text-lg md:text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300 truncate">
                              {announcement.title}
                            </h3>
                            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300 shrink-0" />
                          </div>
                          
                          {/* Timestamp */}
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="w-3.5 h-3.5" />
                            <time className="group-hover:text-foreground transition-colors duration-300">
                              {formatDistanceToNow(new Date(announcement.createdAt), { addSuffix: true })}
                            </time>
                          </div>
                        </div>
                        
                        {/* Status badge */}
                        <div className="shrink-0">
                          <Badge 
                            variant="secondary" 
                            className="text-xs px-3 py-1 bg-primary/10 text-primary border-primary/20 group-hover:bg-primary/20 transition-colors duration-300"
                          >
                            New
                          </Badge>
                        </div>
                      </div>
                      
                      {/* Content preview */}
                      <div className="relative">
                        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed group-hover:text-foreground/80 transition-colors duration-300 mb-3">
                          {announcement.content}
                        </p>
                        
                        {/* Read more indicator */}
                        <div className="flex items-center gap-1.5 text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1">
                          <span>Click to read more</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                      
                      {/* Hover effect line */}
                      <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                    </div>
                  </div>
                </div>
              </AnnouncementModal>
            ))}
          </div>
        ) : (
          <div className="relative overflow-hidden bg-background border border-border/60 rounded-2xl p-12 text-center">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
            
            {/* Content */}
            <div className="relative">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted/50 mb-6">
                <Megaphone className="w-10 h-10 text-muted-foreground/50" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                No Announcements Yet
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Check back soon for important updates and announcements from BITSA.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
