export interface TeamMember {
  name: string;
  role: string;
  description: string;
  image: string;
  social?: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

export const teamMembers: TeamMember[] = [
  {
    name: "Aman Sharma",
    role: "Founder & CEO",
    description:
      "A visionary leader passionate about youth empowerment and social change. Aman founded ONO in 2020 with a mission to create a better tomorrow through community-driven initiatives.",
    image: "/images/team/founder.jpg",
    social: {
      linkedin: "#",
      twitter: "#",
      email: "aman@overandout.org",
    },
  },
  {
    name: "Neha Verma",
    role: "President",
    description:
      "With over 8 years of experience in social work, Neha leads strategic planning and organizational growth. She brings deep expertise in women empowerment programs.",
    image: "/images/team/president.jpg",
    social: {
      linkedin: "#",
      twitter: "#",
      email: "neha@overandout.org",
    },
  },
  {
    name: "Rahul Singh",
    role: "Vice President",
    description:
      "A dynamic leader with a background in environmental science, Rahul oversees all environmental and sustainability campaigns at ONO.",
    image: "/images/team/vp.jpg",
    social: {
      linkedin: "#",
      twitter: "#",
      email: "rahul@overandout.org",
    },
  },
  {
    name: "Priya Gupta",
    role: "Volunteer Head",
    description:
      "Priya manages a network of 18,500+ volunteers across 40+ cities. Her leadership has been pivotal in scaling ONO's grassroots operations.",
    image: "/images/team/volunteer-head.jpg",
    social: {
      linkedin: "#",
      twitter: "#",
      email: "priya@overandout.org",
    },
  },
  {
    name: "Ankit Yadav",
    role: "Treasurer",
    description:
      "A chartered accountant by profession, Ankit ensures complete financial transparency and manages all financial operations and compliance.",
    image: "/images/team/treasurer.jpg",
    social: {
      linkedin: "#",
      twitter: "#",
      email: "ankit@overandout.org",
    },
  },
];
