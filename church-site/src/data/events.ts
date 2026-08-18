export interface EventItem {
  title: string;
  date: string;
  description: string;
  location: string;
  category: string;
  href: string;
}

// PLACEHOLDER DATA — replace with real events.
// Later, this can move to src/content/events/ as individual files.
export const events: EventItem[] = [
  {
    title: "Fall Family Picnic",
    date: "Sat, Sep 12",
    description: "Food, games, and music for the whole family on the front lawn.",
    location: "Main Campus",
    category: "Community",
    href: "/events",
  },
  {
    title: "New Here Lunch",
    date: "Sun, Sep 20",
    description: "Meet our pastors and learn more about the church over lunch.",
    location: "Fellowship Hall",
    category: "Community",
    href: "/events",
  },
  {
    title: "Students Game Night",
    date: "Fri, Sep 25",
    description: "A night of games, snacks, and community for middle and high schoolers.",
    location: "Student Center",
    category: "Students",
    href: "/events",
  },
  {
    title: "Women's Bible Study Kickoff",
    date: "Tue, Sep 29",
    description: "Join us as we begin a new study together this fall.",
    location: "Room 204",
    category: "Adults",
    href: "/events",
  },
];
