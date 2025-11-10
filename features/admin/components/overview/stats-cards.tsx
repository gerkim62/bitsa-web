
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
      bgGradient: "bg-gradient-to-br from-blue-50 via-blue-50 to-indigo-100 dark:from-blue-950/30 dark:via-blue-900/20 dark:to-indigo-900/30",
      iconColor: "text-blue-600 dark:text-blue-400",
      ringColor: "ring-blue-200 dark:ring-blue-800",
    },
    {
      title: "Published Articles",
      value: stats.articles.published,
      description: `${stats.articles.pendingReview} pending review`,
      icon: FileText,
      bgGradient: "bg-gradient-to-br from-emerald-50 via-green-50 to-teal-100 dark:from-emerald-950/30 dark:via-green-900/20 dark:to-teal-900/30",
      iconColor: "text-emerald-600 dark:text-emerald-400",
      ringColor: "ring-emerald-200 dark:ring-emerald-800",
    },
    {
      title: "Announcements",
      value: stats.announcements.total,
      description: "Active announcements",
      icon: Megaphone,
      bgGradient: "bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-100 dark:from-violet-950/30 dark:via-purple-900/20 dark:to-fuchsia-900/30",
      iconColor: "text-violet-600 dark:text-violet-400",
      ringColor: "ring-violet-200 dark:ring-violet-800",
    },
    {
      title: "Events",
      value: stats.events.total,
      description: `${stats.events.featured} featured`,
      icon: Calendar,
      bgGradient: "bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-100 dark:from-orange-950/30 dark:via-amber-900/20 dark:to-yellow-900/30",
      iconColor: "text-orange-600 dark:text-orange-400",
      ringColor: "ring-orange-200 dark:ring-orange-800",
    },
    {
      title: "Leadership",
      value: stats.leadership.total,
      description: "Team members",
      icon: Crown,
      bgGradient: "bg-gradient-to-br from-amber-50 via-yellow-50 to-lime-100 dark:from-amber-950/30 dark:via-yellow-900/20 dark:to-lime-900/30",
      iconColor: "text-amber-600 dark:text-amber-400",
      ringColor: "ring-amber-200 dark:ring-amber-800",
    },
    {
      title: "Contacts",
      value: stats.contacts.total,
      description: "Contact entries",
      icon: Phone,
      bgGradient: "bg-gradient-to-br from-rose-50 via-pink-50 to-red-100 dark:from-rose-950/30 dark:via-pink-900/20 dark:to-red-900/30",
      iconColor: "text-rose-600 dark:text-rose-400",
      ringColor: "ring-rose-200 dark:ring-rose-800",
    },
  ];

  return (
    <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
      {cards.map((card) => (
        <Card 
          key={card.title} 
          className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1 group"
        >
          <div className={`absolute inset-0 ${card.bgGradient} opacity-100`} />
          
          <CardHeader className="relative pb-1 pt-3 md:pb-2 md:pt-4">
            <div className="flex items-start justify-between">
              <div className="space-y-1 flex-1">
                <CardTitle className="text-xs font-semibold text-foreground/70">
                  {card.title}
                </CardTitle>
              </div>
              <div className={`p-1.5 md:p-2 rounded-xl ${card.bgGradient} ring-3 ${card.ringColor} shadow-md group-hover:scale-110 transition-transform duration-300`}>
                <card.icon className={`h-4 w-4 md:h-5 md:w-5 ${card.iconColor}`} strokeWidth={2.5} />
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="relative pt-0 pb-3 md:pb-4">
            <div className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground mb-1 group-hover:scale-105 transition-transform duration-300 origin-left">
              {card.value.toLocaleString()}
            </div>
            <p className="text-xs font-medium text-foreground/60 tracking-wide uppercase">
              {card.description}
            </p>
          </CardContent>
          
          <div className="absolute top-0 right-0 w-28 h-28 bg-white/30 dark:bg-white/5 rounded-full blur-3xl -translate-y-14 translate-x-14 group-hover:scale-150 transition-transform duration-700" />
        </Card>
      ))}
    </div>
  );
};

export default StatsCards;