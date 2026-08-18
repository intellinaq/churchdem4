export interface NextStep {
  title: string;
  description: string;
  href: string;
}

export const nextSteps: NextStep[] = [
  {
    title: "I'm New",
    description: "New here? Start with the basics — what to expect, where to park, and where the kids go.",
    href: "/visit",
  },
  {
    title: "Follow Jesus",
    description: "Take the first step in your faith and learn what it means to follow Christ.",
    href: "/about#beliefs",
  },
  {
    title: "Get Baptized",
    description: "Baptism is a public step of faith. Find out how to take yours.",
    href: "/ministries",
  },
  {
    title: "Find Community",
    description: "Life is better together. Join a small group near you.",
    href: "/groups",
  },
  {
    title: "Serve",
    description: "Use your gifts to serve your church family and your city.",
    href: "/ministries#serve",
  },
];
