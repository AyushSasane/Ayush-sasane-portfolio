export type Shot = { src: string; alt: string; caption?: string; kind: "phone" | "browser" | "banner"; w: number; h: number };

/** One stop of a web project's homepage tour: a module tab and its screen. focus is the object-position used when the screen is cropped on phones. */
export type TourStop = { label: string; text: string; shot: Shot; focus: string };

export type Project = {
  slug: string;
  name: string;
  category: string;
  platform: string;
  forWhom: string;
  summary: string;
  highlights: string[];
  features: { title: string; text: string }[];
  tint: string; // muted brand tint for the card background
  pastel?: string; // soft brand pastel behind the homepage phone deck details
  tour?: TourStop[]; // web software: tabbed tour of real screens on the homepage
  tech?: string[]; // technologies used; shown on the case study once added
  installs?: string; // public Google Play install count, shown only where it helps
  link?: { label: string; href: string; store?: boolean };
  shots: Shot[];
};

const phone = (base: string, alt: string, caption?: string): Shot => ({ src: `/img/${base}`, alt, caption, kind: "phone", w: 636, h: 1400 });
const browser = (base: string, alt: string, caption?: string): Shot => ({ src: `/img/${base}`, alt, caption, kind: "browser", w: 1800, h: 978 });
const web = (base: string, alt: string): Shot => ({ src: `/img/${base}`, alt, kind: "browser", w: 2000, h: 1093 });
const smallPhone = (base: string, alt: string, caption?: string): Shot => ({ src: `/img/${base}`, alt, caption, kind: "phone", w: 264, h: 592 });
const banner = (base: string, alt: string): Shot => ({ src: `/img/${base}`, alt, kind: "banner", w: 1600, h: 533 });

export const projects: Project[] = [
  {
    slug: "mindspark-crm",
    name: "Mindspark Edutech CRM",
    category: "Education business CRM",
    platform: "Web and mobile",
    forWhom: "For Mindspark Edutech's team, to run leads, students, payments and daily operations in one place.",
    summary: "A CRM for education teams to manage leads, students, payments and daily operations, with web and mobile access.",
    highlights: ["Leads, follow-ups and field visits", "Schools, students, courses and trainers", "Instalments, expenses, inventory and vendors"],
    features: [
      { title: "Leads and follow-ups", text: "Capture enquiries, track lead history, record field visits and manage student conversions." },
      { title: "Schools and learning", text: "Manage schools, students, courses, trainers, student rosters and lecture records." },
      { title: "Payments and operations", text: "Track instalments, expenses, reimbursements, inventory, project kits and vendors." },
      { title: "Team visibility", text: "Business dashboards, campaigns and partners, plus customer portal access." },
    ],
    tint: "#F4EEDB",
    pastel: "#FBEFC8", // Mindspark gold
    tour: [
      { label: "Dashboard", text: "Schools, collections, enrolments and conversions in one view.", focus: "30% 0%", shot: web("crm-web-dashboard", "CRM dashboard with schools, collections, students, applications and lead trends") },
      { label: "AI assistant", text: "Add a lead, log a call or record an expense by asking. Nothing saves until you confirm.", focus: "100% 0%", shot: web("crm-web-assistant", "CRM assistant panel with quick tasks such as adding a lead or logging a call") },
      { label: "Leads", text: "Each school moves from new to converted, with calls, notes and follow-ups.", focus: "35% 0%", shot: web("crm-web-lead", "A school lead with its stage, touchpoints, next follow-up and contact details") },
      { label: "Onboarding", text: "Six steps take a school from signed MOU to student logins.", focus: "80% 0%", shot: web("crm-web-applications", "School onboarding checklist from MOU to student logins, with payment status") },
      { label: "Payroll", text: "Salaries, expenses and staff claims, with approvals flagged up front.", focus: "35% 0%", shot: web("crm-web-payroll", "Expenses and payroll overview with spend by category and items needing approval") },
    ],
    link: { label: "Visit the live CRM", href: "https://crm.mindsparkedutech.com/" },
    shots: [
      browser("crm-gallery-dashboard", "CRM dashboard with school, revenue, student and lead reports", "Dashboard"),
      browser("crm-gallery-followups", "CRM follow-ups board grouped by status", "Follow-ups"),
      browser("crm-gallery-staff", "CRM staff and users list with roles", "Staff and users"),
      browser("crm-gallery-courses", "CRM courses by grade", "Courses"),
    ],
  },
  {
    slug: "spoki",
    name: "SPOKI",
    category: "AI English learning app",
    platform: "Android",
    forWhom: "For English learners who want to practise speaking with an AI coach.",
    summary: "An interactive English learning app where people practise conversations, learn through stories and follow their progress.",
    highlights: ["Text and voice chat with an AI coach", "Stories and quizzes", "Free and premium plans, with an admin panel"],
    features: [
      { title: "Conversation practice", text: "Chat with an AI by text or voice, with speech transcription and spoken replies." },
      { title: "Stories and quizzes", text: "Create stories, practise with them and test learning through quizzes." },
      { title: "Learning progress", text: "Revisit learning history, quiz results and progress screens." },
      { title: "Plans and content", text: "Free and premium access, subscriptions, and management of stories, users and feedback." },
    ],
    tint: "#ECE9F4",
    pastel: "#ECE4FD", // SPOKI purple
    link: { label: "Get it on Google Play", href: "https://play.google.com/store/apps/details?id=com.spokiai", store: true },
    shots: [
      phone("spoki-gallery-1", "SPOKI home with stories and speaking practice", "Home"),
      phone("spoki-gallery-3", "SPOKI voice conversation with an AI coach", "Voice conversation"),
      phone("spoki-gallery-2", "SPOKI screen for choosing an AI coach", "Choose a coach"),
      phone("spoki-gallery-4", "SPOKI learning history", "Learning history"),
    ],
  },
  {
    slug: "shri-patan-jain-mandal",
    name: "Shri Patan Jain Mandal",
    category: "Community app",
    platform: "Android",
    forWhom: "For members of the Shri Patan Jain Mandal community, to stay connected and reach community services in one app.",
    summary: "A community app that keeps members connected and brings family information, events, businesses and community services into one place.",
    highlights: ["Posts, member profiles and chat", "Family records and matrimony", "Events, magazines and a digital member ID"],
    features: [
      { title: "Member connections", text: "Share posts, browse member profiles and chat directly with text and media." },
      { title: "Family and matrimony", text: "Manage family records and explore matrimony listings and profiles." },
      { title: "Community updates", text: "Discover events, receive notifications, read magazines and browse local businesses." },
      { title: "Member services", text: "Assistance and education relief screens, with QR scanning in the app." },
    ],
    tint: "#F3E7DA",
    pastel: "#E1EAFA", // Mandal royal blue
    installs: "1K+",
    link: { label: "Get it on Google Play", href: "https://play.google.com/store/apps/details?id=app.patan.jainmandal.shree_patan_jain_mandal", store: true },
    shots: [
      phone("spjm-gallery-1", "Shri Patan Jain Mandal app home", "Home"),
      phone("spjm-gallery-5", "Digital member ID with QR code", "Digital member ID"),
      phone("spjm-gallery-2", "List of community institutes", "Institutes"),
    ],
  },
  {
    slug: "purana-bazar",
    name: "Purana Bazar",
    category: "Machinery marketplace",
    platform: "Android",
    forWhom: "For buyers and sellers of machinery, with tools for administrators to manage the catalog.",
    summary: "A marketplace that brings machinery listings and buyer enquiries together, with tools for administrators to manage the catalog.",
    highlights: ["Listings with photos, details and maps", "Buyer enquiries", "Approval, editing and sold status for admins"],
    features: [
      { title: "Discover machinery", text: "Browse the catalog and featured listings, with photos, machine details and location maps." },
      { title: "Buyer enquiries", text: "Submit enquiries about machines and review them from the admin workspace." },
      { title: "Listing control", text: "Create and edit listings, approve or reject submissions, restore listings and mark machines as sold." },
      { title: "Marketplace administration", text: "Manage categories, users, uploaded media and account deletion requests." },
    ],
    tint: "#E4EBF2",
    link: { label: "Get it on Google Play", href: "https://play.google.com/store/apps/details?id=com.tbi.puranabazar", store: true },
    shots: [banner("purana-bazar-poster", "Purana Bazar Machinery banner")],
  },
  {
    slug: "vahansetu",
    name: "VahanSetu",
    category: "Vehicle QR platform",
    platform: "Mobile app and web",
    forWhom: "For vehicle owners: anyone can look up the QR sticker on a vehicle and notify its owner.",
    summary: "A QR-based vehicle platform that lets people look up a vehicle sticker and send a notification to its owner.",
    highlights: ["Vehicle registration and QR stickers", "Scan or enter an ID to notify the owner", "Emergency contacts, multilingual app"],
    features: [
      { title: "Vehicle management", text: "Register vehicles, view their details and keep vehicle information up to date." },
      { title: "QR stickers", text: "Generate stickers linked to vehicles and look them up by camera scan or manual ID entry." },
      { title: "Owner notifications", text: "Use a web lookup to send a notification to a vehicle owner." },
      { title: "Profiles and accessibility", text: "Emergency contacts and user profiles, with account login and a multilingual mobile interface." },
    ],
    tint: "#F4E6DE",
    pastel: "#FDE9DA", // VahanSetu orange
    shots: [
      smallPhone("vahansetu-gallery-1", "VahanSetu dashboard listing registered vehicles and their stickers", "Dashboard"),
      smallPhone("vahansetu-gallery-2", "VahanSetu form to link a sticker to a vehicle", "Vehicle registration"),
      smallPhone("vahansetu-gallery-3", "VahanSetu vehicle details with sticker status", "Vehicle details"),
      smallPhone("vahansetu-gallery-4", "VahanSetu profile with account information", "Profile"),
      banner("vahansetu-poster", "VahanSetu banner"),
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
