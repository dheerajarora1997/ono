export interface Campaign {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  raised: number;
  goal: number;
  volunteers: number;
  deadline: string;
  image: string;
  gallery: string[];
}

export const campaigns: Campaign[] = [
  {
    id: "mission-green-india",
    title: "Mission Green India",
    description:
      "A nationwide tree plantation drive aiming to plant 1 million trees across India by 2026. Join us in creating a greener, healthier future for generations to come.",
    icon: "TreePine",
    color: "from-green-500 to-emerald-600",
    raised: 875000,
    goal: 1500000,
    volunteers: 4200,
    deadline: "2026-12-31",
    image: "/images/campaigns/green-india.jpg",
    gallery: [],
  },
  {
    id: "project-smile",
    title: "Project Smile",
    description:
      "Bringing joy to underprivileged children through educational toys, books, stationery, and birthday celebrations. Every child deserves a reason to smile.",
    icon: "Smile",
    color: "from-yellow-400 to-orange-500",
    raised: 320000,
    goal: 500000,
    volunteers: 1800,
    deadline: "2026-06-30",
    image: "/images/campaigns/project-smile.jpg",
    gallery: [],
  },
  {
    id: "blood-donation-drive",
    title: "Blood Donation Drive",
    description:
      "A mega blood donation campaign across 20 cities to collect 10,000 units of blood. One donation can save up to three lives.",
    icon: "Droplets",
    color: "from-red-500 to-rose-600",
    raised: 180000,
    goal: 300000,
    volunteers: 2500,
    deadline: "2026-09-15",
    image: "/images/campaigns/blood-drive.jpg",
    gallery: [],
  },
  {
    id: "clean-india",
    title: "Clean India Campaign",
    description:
      "Community-driven cleanliness campaigns across 50 cities focusing on waste management, recycling, and creating clean public spaces.",
    icon: "Sparkles",
    color: "from-cyan-500 to-blue-600",
    raised: 425000,
    goal: 750000,
    volunteers: 3100,
    deadline: "2026-10-02",
    image: "/images/campaigns/clean-india.jpg",
    gallery: [],
  },
  {
    id: "feed-the-hungry",
    title: "Feed The Hungry",
    description:
      "Distributing 1 million meals to underprivileged families, daily wage workers, and homeless individuals across India.",
    icon: "UtensilsCrossed",
    color: "from-orange-500 to-amber-600",
    raised: 650000,
    goal: 1000000,
    volunteers: 2800,
    deadline: "2026-12-31",
    image: "/images/campaigns/feed-hungry.jpg",
    gallery: [],
  },
  {
    id: "women-safety-drive",
    title: "Women Safety Drive",
    description:
      "Conducting self-defense workshops, safety awareness campaigns, and distributing safety kits to women across 30 cities.",
    icon: "ShieldCheck",
    color: "from-pink-500 to-fuchsia-600",
    raised: 290000,
    goal: 500000,
    volunteers: 1500,
    deadline: "2026-08-15",
    image: "/images/campaigns/women-safety.jpg",
    gallery: [],
  },
  {
    id: "digital-literacy-mission",
    title: "Digital Literacy Mission",
    description:
      "Teaching basic computer skills, internet safety, and digital awareness to 50,000 people in rural India. Bridging the digital divide one village at a time.",
    icon: "Monitor",
    color: "from-violet-500 to-purple-600",
    raised: 540000,
    goal: 800000,
    volunteers: 2100,
    deadline: "2026-11-30",
    image: "/images/campaigns/digital-literacy.jpg",
    gallery: [],
  },
];
