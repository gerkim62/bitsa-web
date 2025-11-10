import { Users, FileText, Megaphone, Calendar, Phone, Crown } from "lucide-react";

type Stats = {
  users: {
    total: number;
    admins: number;
    regular: number;
    verified: number;
    recentRegistrations: number;
  };
  articles: {
    total: number;
    published: number;
    pendingReview: number;
    rejected: number;
  };
  announcements: {
    total: number;
  };
  events: {
    total: number;
    featured: number;
  };
  contacts: {
    total: number;
  };
  leadership: {
    total: number;
  };
};

interface StatsCardsProps {
  stats: Stats;
}

const StatsCards = ({ stats }: StatsCardsProps) => {
  const cards = [
    {
      title: "Total Users",
      value: stats.users.total,
      description: `${stats.users.recentRegistrations} new this month`,
      icon: Users,
      bgGradient: "bg-gradient-to-br from-sky-500/10 via-primary/5 to-blue-500/10",
      iconBg: "bg-sky-100 dark:bg-sky-900/50",
      iconColor: "text-sky-700 dark:text-sky-200",
      ringColor: "ring-sky-200 dark:ring-sky-700",
    },
    {
      title: "Published Articles",
      value: stats.articles.published,
      description: `${stats.articles.pendingReview} pending review`,
      icon: FileText,
      bgGradient: "bg-gradient-to-br from-emerald-500/10 via-accent to-teal-500/10",
      iconBg: "bg-emerald-100 dark:bg-emerald-900/50",
      iconColor: "text-emerald-700 dark:text-emerald-200",
      ringColor: "ring-emerald-200 dark:ring-emerald-700",
    },
    {
      title: "Announcements",
      value: stats.announcements.total,
      description: "Active announcements",
      icon: Megaphone,
      bgGradient: "bg-gradient-to-br from-violet-500/10 via-muted to-indigo-500/10",
      iconBg: "bg-violet-100 dark:bg-violet-500",
      iconColor: "text-violet-700 dark:text-white",
      ringColor: "ring-violet-200 dark:ring-violet-400",
    },
    {
      title: "Events",
      value: stats.events.total,
      description: `${stats.events.featured} featured`,
      icon: Calendar,
      bgGradient: "bg-gradient-to-br from-orange-500/10 via-muted to-amber-500/10",
      iconBg: "bg-orange-100 dark:bg-orange-900/50",
      iconColor: "text-orange-700 dark:text-orange-200",
      ringColor: "ring-orange-200 dark:ring-orange-700",
    },
    {
      title: "Leadership",
      value: stats.leadership.total,
      description: "Team members",
      icon: Crown,
      bgGradient: "bg-gradient-to-br from-yellow-500/10 via-primary/8 to-amber-500/10",
      iconBg: "bg-yellow-100 dark:bg-yellow-900/50",
      iconColor: "text-yellow-800 dark:text-yellow-200",
      ringColor: "ring-yellow-200 dark:ring-yellow-700",
    },
    {
      title: "Contacts",
      value: stats.contacts.total,
      description: "Contact entries",
      icon: Phone,
      bgGradient: "bg-gradient-to-br from-rose-500/10 via-card to-pink-500/10",
      iconBg: "bg-rose-100 dark:bg-rose-900/50",
      iconColor: "text-rose-700 dark:text-rose-200",
      ringColor: "ring-rose-200 dark:ring-rose-700",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3">
      {cards.map((card) => (
        <div 
          key={card.title} 
          className="relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 group"
        >
          <div className={`absolute inset-0 ${card.bgGradient} opacity-100`} />
          
          <div className="relative p-2.5 md:p-3">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0">
                <h3 className="text-[10px] md:text-xs font-semibold text-foreground/90 truncate">
                  {card.title}
                </h3>
              </div>
              <div className={`p-1 md:p-1.5 rounded-lg ${card.iconBg} ring-1 ${card.ringColor} shadow-sm group-hover:scale-110 transition-transform duration-300 ml-1`}>
                <card.icon className={`h-3 w-3 md:h-4 md:w-4 ${card.iconColor}`} strokeWidth={2.5} />
              </div>
            </div>

            <div className="text-xl md:text-2xl font-extrabold tracking-tight text-foreground mb-0.5 group-hover:scale-105 transition-transform duration-300 origin-left">
              {card.value.toLocaleString()}
            </div>
            <p className="text-[9px] md:text-[10px] font-medium text-foreground/70 tracking-wide uppercase truncate">
              {card.description}
            </p>
          </div>
          
          <div className="absolute top-0 right-0 w-16 h-16 md:w-20 md:h-20 bg-white/30 dark:bg-white/5 rounded-full blur-2xl -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-700" />
        </div>
      ))}
    </div>
  );
};

export default StatsCards;