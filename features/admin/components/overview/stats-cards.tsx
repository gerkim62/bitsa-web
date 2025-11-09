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
      color: "text-blue-600",
    },
    {
      title: "Published Articles",
      value: stats.articles.published,
      description: `${stats.articles.pendingReview} pending review`,
      icon: FileText,
      color: "text-green-600",
    },
    {
      title: "Announcements",
      value: stats.announcements.total,
      description: "Active announcements",
      icon: Megaphone,
      color: "text-purple-600",
    },
    {
      title: "Events",
      value: stats.events.total,
      description: `${stats.events.featured} featured`,
      icon: Calendar,
      color: "text-orange-600",
    },
    {
      title: "Leadership",
      value: stats.leadership.total,
      description: "Team members",
      icon: Crown,
      color: "text-yellow-600",
    },
    {
      title: "Contacts",
      value: stats.contacts.total,
      description: "Contact entries",
      icon: Phone,
      color: "text-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map((card) => (
        <Card key={card.title} className="relative overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            <card.icon className={`h-4 w-4 ${card.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
            <p className="text-xs text-muted-foreground">{card.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatsCards;