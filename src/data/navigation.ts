export interface NavLink {
  label: string;
  href: string;
}

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Campaigns", href: "/campaigns" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Donate", href: "/donate" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = {
  quickLinks: [
    { label: "About Us", href: "/about" },
    { label: "Programs", href: "/programs" },
    { label: "Campaigns", href: "/campaigns" },
    { label: "Volunteer", href: "/volunteer" },
    { label: "Donate", href: "/donate" },
  ],
  resources: [
    { label: "Gallery", href: "/gallery" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/contact#faq" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/policies#privacy" },
    { label: "Terms & Conditions", href: "/policies#terms" },
    { label: "Refund Policy", href: "/policies#refund" },
    { label: "Cookie Policy", href: "/policies#cookies" },
    { label: "Code of Conduct", href: "/policies#conduct" },
  ],
};
