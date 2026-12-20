// Every fact on the site lives here or in projects.ts. Edit these, not the components.

export const site = {
  name: "Ayush Sasane",
  firstName: "Ayush",
  lastName: "Sasane",
  role: "Full stack developer",
  city: "Bengaluru",
  country: "India",
  url: "https://ayushsasane-portfolio.netlify.app",
  oneLiner:
    "I build mobile and web apps for businesses: the app your customers use, the admin panel your team runs, and the backend behind them.",
  email: "ayushsasane@gmail.com",
  // WhatsApp in international format, digits only.
  whatsapp: "919881802434",
  whatsappMessage: "Hi Ayush, I have an app idea I'd like to discuss.",
  cvUrl: "https://ayushsasane-portfolio.netlify.app/Ayush-Sasane-Portfolio.pdf",
  // TODO: replace these placeholder links with your real profiles.
  socials: [
    { label: "GitHub", href: "https://github.com/your-username" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-profile" },
  ],
  stack: ["React Native", "React", "Next.js", "Node.js"],
  bio: [
    "I work with React Native, React, Next.js and Node.js. During my internships I built apps on my own, from the mobile screens to the admin panels and the backend services.",
    "So you work with one person for the whole product: the app your customers use, the tools your team runs, and the backend that connects them.",
  ],
} as const;

export const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;
export const emailHref = `mailto:${site.email}?subject=${encodeURIComponent("New app project")}`;

export const services = [
  {
    title: "Mobile apps",
    text: "Android and iOS apps with login, messaging, notifications, payments, and camera or QR features.",
  },
  {
    title: "Web portals and dashboards",
    text: "Websites, customer portals and admin dashboards to run your business.",
  },
  {
    title: "Backend APIs and databases",
    text: "APIs, databases, user accounts and file uploads behind your app or website.",
  },
  {
    title: "AI features",
    text: "Chat and voice features, like the AI conversations and learning tools in SPOKI.",
  },
] as const;

// Draft: confirm or edit these steps.
export const process = [
  { title: "Discuss your idea", text: "We talk through what the app should do and who will use it." },
  { title: "Plan the app", text: "We agree on the screens, features and a timeline that fits the app's complexity." },
  { title: "Build", text: "I build the app, the admin panel and the backend, and share progress as it grows." },
  { title: "Launch and support", text: "I publish the app and maintain it for 3 months after launch." },
] as const;

export const faqs = [
  {
    q: "How long does an app take?",
    a: "It depends on how complex the app is. Once I understand what you need, we agree on a timeline before work starts.",
  },
  {
    q: "Do you maintain the app after launch?",
    a: "Yes. Every project includes 3 months of maintenance after launch.",
  },
  {
    q: "Will you publish the app to the Play Store and App Store?",
    a: "Yes. I handle publishing to the Google Play Store and the Apple App Store.",
  },
  {
    q: "How do payments work?",
    a: "You pay in 3 instalments over the course of the project.",
  },
  {
    q: "Which technologies do you use?",
    a: "React Native for Android and iOS apps, React and Next.js for the web, and Node.js for backends and APIs.",
  },
  {
    q: "Can you add AI features to my app?",
    a: "Yes. I've built AI chat and voice conversations with speech transcription and spoken replies, as in SPOKI.",
  },
] as const;
