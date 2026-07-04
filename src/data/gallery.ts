export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

export const galleryCategories = [
  "All",
  "Education",
  "Environment",
  "Volunteers",
  "Blood Donation",
  "Events",
  "Community",
  "Health",
  "Women Empowerment",
];

export const galleryItems: GalleryItem[] = [
  { id: 1, title: "Teaching underprivileged children", category: "Education", image: "/images/gallery/edu1.jpg" },
  { id: 2, title: "Tree plantation drive", category: "Environment", image: "/images/gallery/env1.jpg" },
  { id: 3, title: "Volunteer meetup 2024", category: "Volunteers", image: "/images/gallery/vol1.jpg" },
  { id: 4, title: "Blood donation camp", category: "Blood Donation", image: "/images/gallery/blood1.jpg" },
  { id: 5, title: "Annual charity gala", category: "Events", image: "/images/gallery/event1.jpg" },
  { id: 6, title: "Community center inauguration", category: "Community", image: "/images/gallery/comm1.jpg" },
  { id: 7, title: "Free health checkup camp", category: "Health", image: "/images/gallery/health1.jpg" },
  { id: 8, title: "Women skill workshop", category: "Women Empowerment", image: "/images/gallery/women1.jpg" },
  { id: 9, title: "Digital literacy class", category: "Education", image: "/images/gallery/edu2.jpg" },
  { id: 10, title: "River cleaning drive", category: "Environment", image: "/images/gallery/env2.jpg" },
  { id: 11, title: "Volunteers distributing food", category: "Volunteers", image: "/images/gallery/vol2.jpg" },
  { id: 12, title: "Blood donor recognition", category: "Blood Donation", image: "/images/gallery/blood2.jpg" },
  { id: 13, title: "Cultural event celebration", category: "Events", image: "/images/gallery/event2.jpg" },
  { id: 14, title: "Sanitation awareness rally", category: "Community", image: "/images/gallery/comm2.jpg" },
  { id: 15, title: "Yoga and wellness camp", category: "Health", image: "/images/gallery/health2.jpg" },
  { id: 16, title: "Self-defense training", category: "Women Empowerment", image: "/images/gallery/women2.jpg" },
];
