export interface Testimonial {
  name: string;
  role: string;
  content: string;
  image: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Riya Mehta",
    role: "Volunteer since 2021",
    content:
      "Joining ONO was the best decision of my life. The organization has given me a platform to make a real difference. Every campaign I've participated in has been life-changing — not just for the communities we serve, but for me personally.",
    image: "/images/testimonials/person1.jpg",
    rating: 5,
  },
  {
    name: "Vikram Patel",
    role: "Monthly Donor",
    content:
      "I've been donating to ONO for two years now, and the transparency they maintain is remarkable. I receive regular updates about how my contributions are being used. It feels amazing to know my small donations are creating such a huge impact.",
    image: "/images/testimonials/person2.jpg",
    rating: 5,
  },
  {
    name: "Dr. Sunita Kapoor",
    role: "Medical Volunteer",
    content:
      "As a doctor, I've volunteered at several of ONO's health camps. The dedication of the team and the way they organize these camps in remote areas is truly commendable. They are reaching people who have never seen a doctor in their lives.",
    image: "/images/testimonials/person3.jpg",
    rating: 5,
  },
  {
    name: "Arjun Reddy",
    role: "Corporate Partner",
    content:
      "Our company's CSR partnership with ONO has been incredibly productive. Their professionalism, detailed reporting, and genuine impact on communities make them an ideal partner for any organization looking to make a social contribution.",
    image: "/images/testimonials/person4.jpg",
    rating: 5,
  },
  {
    name: "Meera Joshi",
    role: "Beneficiary Parent",
    content:
      "My daughter received a scholarship through ONO's Education for All program. Today she is studying engineering. I cannot express how grateful our family is. ONO didn't just help one child — they changed an entire family's future.",
    image: "/images/testimonials/person5.jpg",
    rating: 5,
  },
  {
    name: "Karan Malhotra",
    role: "Youth Ambassador",
    content:
      "Being a Youth Ambassador for ONO has taught me leadership, empathy, and the power of collective action. The mentorship I received here has shaped my career and my worldview. If you want to grow as a person, volunteer with ONO.",
    image: "/images/testimonials/person6.jpg",
    rating: 5,
  },
];
