export interface Ministry {
  name: string;
  description: string;
  href: string;
}

export const ministries: Ministry[] = [
  { name: "Kids", description: "A safe, fun place for kids to learn about Jesus.", href: "/ministries/kids" },
  { name: "Students", description: "Middle and high schoolers growing in faith together.", href: "/ministries/students" },
  { name: "Adults", description: "Classes and gatherings for every stage of life.", href: "/ministries/adults" },
  { name: "Young Adults", description: "Community for those in their 20s and 30s.", href: "/ministries/young-adults" },
  { name: "Care", description: "Prayer, counseling, and support when life is hard.", href: "/care" },
  { name: "Missions", description: "Serving our city and the world in Jesus' name.", href: "/ministries/missions" },
];
