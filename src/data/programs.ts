export interface Program {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  color: string;
  objectives: string[];
  impact: string[];
  image: string;
}

export const programs: Program[] = [
  {
    id: "education",
    title: "Education for All",
    shortDescription: "Providing quality education and scholarships to underprivileged children across India.",
    description:
      "Our Education for All program focuses on bridging the educational gap in underserved communities. We provide free tutoring, school supplies, scholarships, and mentorship to children who lack access to quality education. Through our network of volunteer teachers and partnerships with local schools, we have impacted thousands of young minds.",
    icon: "GraduationCap",
    color: "from-blue-500 to-indigo-600",
    objectives: [
      "Provide free education to 10,000+ children annually",
      "Distribute school supplies and learning materials",
      "Offer scholarships for higher education",
      "Train and deploy volunteer teachers in rural areas",
      "Establish community libraries and learning centers",
    ],
    impact: ["8,500+ students educated", "200+ volunteer teachers deployed", "50+ learning centers established"],
    image: "/images/programs/education.jpg",
  },
  {
    id: "women-empowerment",
    title: "Women Empowerment",
    shortDescription: "Empowering women through skill development, financial literacy, and leadership programs.",
    description:
      "Our Women Empowerment initiative focuses on creating opportunities for women in underserved communities. Through vocational training, financial literacy workshops, self-defense classes, and leadership development programs, we help women gain independence and confidence.",
    icon: "Crown",
    color: "from-pink-500 to-rose-600",
    objectives: [
      "Train 5,000+ women in vocational skills annually",
      "Conduct financial literacy workshops in 100+ villages",
      "Establish women-led self-help groups",
      "Provide self-defense training",
      "Create entrepreneurship opportunities",
    ],
    impact: ["3,200+ women trained", "150+ self-help groups created", "500+ women entrepreneurs supported"],
    image: "/images/programs/women.jpg",
  },
  {
    id: "digital-literacy",
    title: "Digital Literacy",
    shortDescription: "Teaching essential digital skills to bridge the technology divide in rural communities.",
    description:
      "The Digital Literacy Mission aims to bridge the digital divide by providing computer education, internet awareness, and digital skills training to youth and adults in rural and semi-urban areas. We set up digital labs and conduct workshops to make technology accessible to all.",
    icon: "Monitor",
    color: "from-cyan-500 to-teal-600",
    objectives: [
      "Set up 50+ digital learning labs",
      "Train 15,000+ people in basic computer skills",
      "Teach online safety and digital awareness",
      "Provide coding workshops for youth",
      "Enable digital access to government services",
    ],
    impact: ["12,000+ digitally literate individuals", "35+ labs established", "2,000+ youth trained in coding"],
    image: "/images/programs/digital.jpg",
  },
  {
    id: "health-camps",
    title: "Health Camps",
    shortDescription: "Organizing free health checkups, medical camps, and wellness programs across communities.",
    description:
      "We organize free health camps in underserved areas providing basic health checkups, eye exams, dental care, and awareness about hygiene, nutrition, and mental health. Our medical volunteers and partnered healthcare professionals ensure quality care reaches those who need it most.",
    icon: "Stethoscope",
    color: "from-green-500 to-emerald-600",
    objectives: [
      "Conduct 100+ health camps annually",
      "Provide free health checkups to 20,000+ people",
      "Distribute medicines and health kits",
      "Organize mental health awareness sessions",
      "Partner with hospitals for referral care",
    ],
    impact: ["18,000+ free checkups conducted", "80+ health camps organized", "5,000+ health kits distributed"],
    image: "/images/programs/health.jpg",
  },
  {
    id: "blood-donation",
    title: "Blood Donation Drives",
    shortDescription: "Regular blood donation camps saving lives and building a strong donor community.",
    description:
      "Our blood donation drives are conducted regularly across multiple cities in partnership with blood banks and hospitals. We focus on creating awareness about the importance of blood donation and maintaining a strong database of voluntary donors ready to help in emergencies.",
    icon: "Droplets",
    color: "from-red-500 to-rose-600",
    objectives: [
      "Organize 50+ blood donation drives annually",
      "Collect 10,000+ units of blood",
      "Build a volunteer donor database",
      "Conduct awareness campaigns about blood donation",
      "Partner with 25+ hospitals and blood banks",
    ],
    impact: ["5,200+ blood donors registered", "8,500+ units collected", "3,000+ lives saved"],
    image: "/images/programs/blood.jpg",
  },
  {
    id: "tree-plantation",
    title: "Tree Plantation",
    shortDescription: "Planting trees and promoting environmental sustainability for a greener future.",
    description:
      "Our tree plantation drives bring communities together to plant and nurture trees. We focus on planting native species, creating urban green spaces, and educating communities about the importance of environmental conservation and sustainable living.",
    icon: "TreePine",
    color: "from-green-600 to-lime-500",
    objectives: [
      "Plant 50,000 trees by 2025",
      "Create 20+ community gardens",
      "Conduct environmental awareness workshops",
      "Maintain survival rate above 80%",
      "Engage schools in eco-clubs",
    ],
    impact: ["25,000+ trees planted", "15+ community gardens created", "100+ schools engaged"],
    image: "/images/programs/trees.jpg",
  },
  {
    id: "animal-welfare",
    title: "Animal Welfare",
    shortDescription: "Protecting and caring for stray and injured animals through rescue and rehabilitation.",
    description:
      "Our Animal Welfare program focuses on rescuing, treating, and rehabilitating stray and injured animals. We run vaccination drives, sterilization programs, and adoption campaigns while educating communities about compassionate treatment of animals.",
    icon: "PawPrint",
    color: "from-amber-500 to-orange-600",
    objectives: [
      "Rescue and rehabilitate 1,000+ animals annually",
      "Conduct vaccination drives for stray animals",
      "Run sterilization programs",
      "Promote animal adoption",
      "Educate communities about animal welfare",
    ],
    impact: ["800+ animals rescued", "2,000+ vaccinations", "300+ successful adoptions"],
    image: "/images/programs/animals.jpg",
  },
  {
    id: "food-distribution",
    title: "Food Distribution",
    shortDescription: "Distributing meals and groceries to families in need across communities.",
    description:
      "Our Food Distribution program ensures no one goes hungry. We distribute cooked meals, grocery kits, and nutrition packs to families living below the poverty line, daily wage workers, orphanages, and old age homes. During COVID-19, we distributed over 50,000 meals.",
    icon: "UtensilsCrossed",
    color: "from-orange-500 to-red-500",
    objectives: [
      "Distribute 100,000+ meals annually",
      "Provide monthly grocery kits to 500+ families",
      "Support orphanages and old age homes",
      "Minimize food wastage through community kitchens",
      "Emergency food relief during disasters",
    ],
    impact: ["75,000+ meals distributed", "400+ families supported monthly", "50,000+ COVID meals served"],
    image: "/images/programs/food.jpg",
  },
  {
    id: "disaster-relief",
    title: "Disaster Relief",
    shortDescription: "Providing emergency aid, relief materials, and rehabilitation during natural disasters.",
    description:
      "When disaster strikes, ONO mobilizes rapidly to provide emergency relief. We distribute essential supplies, set up temporary shelters, provide medical aid, and support long-term rehabilitation. Our disaster response teams are trained and ready to deploy within hours.",
    icon: "ShieldAlert",
    color: "from-violet-500 to-purple-600",
    objectives: [
      "Deploy relief teams within 24 hours",
      "Distribute emergency supply kits",
      "Set up temporary medical facilities",
      "Provide psychological support to affected families",
      "Support long-term rehabilitation and rebuilding",
    ],
    impact: ["10,000+ families supported", "5 major disaster relief operations", "50,000+ relief kits distributed"],
    image: "/images/programs/disaster.jpg",
  },
  {
    id: "community-development",
    title: "Community Development",
    shortDescription: "Strengthening communities through infrastructure, sanitation, and skill-building programs.",
    description:
      "Our Community Development program takes a holistic approach to uplifting communities. We work on sanitation infrastructure, clean water access, community centers, skill development, and local governance strengthening to create self-sustaining communities.",
    icon: "Building2",
    color: "from-teal-500 to-cyan-600",
    objectives: [
      "Build 50+ community centers",
      "Improve sanitation in 100+ villages",
      "Provide clean water access",
      "Conduct skill development workshops",
      "Strengthen local governance and self-governance models",
    ],
    impact: ["30+ community centers built", "80+ villages with improved sanitation", "5,000+ individuals skill-trained"],
    image: "/images/programs/community.jpg",
  },
];
