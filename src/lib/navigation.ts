export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "HOME", href: "/" },
  { label: "HISTORY", href: "/history", description: "Founding inspiration and institutional purpose" },
  { label: "WHAT WE DO", href: "/what-we-do", description: "Research, documentation and programmes" },
  { label: "TRUSTEES", href: "/trustees", description: "Institutional governance and leadership" },
  { label: "CONTACT US", href: "/contact", description: "Institutional and programme enquiries" },
];

export const INSTITUTION_INFO = {
  name: "Darshak Itihas Nidhi",
  acronym: "DIN",
  tagline: "A Foundation for Studies in History",
  established: "Institutional record pending verification",
  subtitle: "Historical Research and Public Knowledge",
  regNo: "Registration details not provided",
  address: "10, Dhanushya Society, Sama Road, Vadodara 390008, Gujarat, INDIA",
  email: "dingujaratsea@gmail.com",
  phone: "+91 (0)265 2791499",
  fax: "+91 (0)265 278 1060",
  hours: "By prior appointment",
};
