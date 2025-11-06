import { prisma } from "@/lib/prisma";

export async function getAnnouncements() {
  // Hardcoded data for testing
  // return [
  //   {
  //     id: 1,
  //     title: "Welcome to BITSA 2025",
  //     content:
  //       "We are excited to announce the launch of our new website! This platform will serve as a hub for all IT students at UEAB to stay connected, informed, and engaged with upcoming events, workshops, and opportunities.\n\nStay tuned for more updates and make sure to check back regularly for announcements.",
  //     createdAt: new Date("2024-11-01T10:00:00Z"),
  //     updatedAt: new Date("2024-11-01T10:00:00Z"),
  //   },
  //   {
  //     id: 2,
  //     title: "Upcoming Tech Workshop - Cloud Computing",
  //     content:
  //       "Join us for an exciting workshop on Cloud Computing fundamentals!\n\nDate: December 15, 2025\nTime: 2:00 PM - 5:00 PM\nVenue: Computer Lab A\n\nTopics covered:\n- Introduction to Cloud Services\n- AWS vs Azure vs Google Cloud\n- Hands-on deployment exercises\n- Career opportunities in Cloud Computing\n\nRegistration is now open. Limited seats available!",
  //     createdAt: new Date("2024-11-03T14:30:00Z"),
  //     updatedAt: new Date("2024-11-03T14:30:00Z"),
  //   },
  //   {
  //     id: 3,
  //     title: "Hackathon 2025 Registration Open",
  //     content:
  //       "BITSA is proud to announce our annual Hackathon event!\n\nBuild innovative solutions, network with industry professionals, and compete for amazing prizes.\n\nEvent Details:\n- Date: January 20-21, 2025\n- Duration: 24 hours\n- Team Size: 2-4 members\n- Prize Pool: 50,000 KES\n\nRegister your team by December 31st, 2024.\n\nWhether you're a beginner or an experienced developer, this is a great opportunity to learn, collaborate, and showcase your skills!",
  //     createdAt: new Date("2024-11-05T09:15:00Z"),
  //     updatedAt: new Date("2024-11-05T09:15:00Z"),
  //   },
  //   {
  //     id: 4,
  //     title: "New BITSA Executive Committee",
  //     content:
  //       "We are pleased to announce the newly elected BITSA Executive Committee for the 2024/2025 academic year!\n\nChairperson: Jane Doe\nVice Chairperson: John Smith\nSecretary: Mary Johnson\nTreasurer: David Brown\n\nCongratulations to the new team! We look forward to an exciting year ahead with innovative programs and events for all IT students.",
  //     createdAt: new Date("2024-10-28T16:45:00Z"),
  //     updatedAt: new Date("2024-10-28T16:45:00Z"),
  //   },
  // ];

  // Uncomment below to use real database data
  const announcements = await prisma.announcement.findMany({
    orderBy: { createdAt: "desc" },
  });
  return announcements;
}
