// Every fact on the site lives here or in projects.ts. Edit these, not the components.

export const site = {
  name: "Ayush Sasane",
  firstName: "Ayush",
  lastName: "Sasane",
  role: "Full stack developer",
  city: "Bengaluru",
  country: "India",
  url: "https://ayushsasane-portfolio.netlify.app",
  // The hero splits the one-liner: a short promise, then what that means.
  headline: "I build mobile and web apps for businesses.",
  subline: "The app your customers use, the admin panel your team runs, and the backend behind them.",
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
  // Free access key from web3forms.com, made with your email. Until it is set, the contact form opens a pre-filled email instead.
  web3formsKey: "",
  stack: ["React Native", "React", "Next.js", "Node.js"],
  // Add more tools here (databases, hosting, AI services) and they appear in the About section.
  stackGroups: [
    { group: "Mobile", items: ["React Native"] },
    { group: "Web", items: ["React", "Next.js"] },
    { group: "Backend", items: ["Node.js"] },
  ],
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
    text: "Android and iOS apps your customers download: login, chat, notifications, subscriptions, and camera or QR features.",
    tech: "React Native",
    examples: ["spoki", "shri-patan-jain-mandal"],
  },
  {
    title: "Websites and web apps",
    text: "Fast websites and web apps your customers use in the browser, from a public page to a full customer portal.",
    tech: "React, Next.js",
    examples: ["vahansetu"],
  },
  {
    title: "Business software",
    text: "CRMs and admin panels to run leads, students, payments, inventory or listings from one dashboard.",
    tech: "React, Next.js, Node.js",
    examples: ["mindspark-crm", "purana-bazar"],
  },
  {
    title: "Backend and APIs",
    text: "The server behind your app: user accounts, databases, file uploads, notifications and APIs.",
    tech: "Node.js",
    examples: ["mindspark-crm", "spoki"],
  },
  {
    title: "AI features",
    text: "AI chat and voice conversations with speech transcription and spoken replies, built into your app.",
    tech: "React Native, Node.js",
    examples: ["spoki"],
  },
] as const;

// Draft: confirm or edit these steps.
export const process = [
  { title: "Discover", text: "We talk through your business, who will use the app and what it must do.", get: "A clear list of what the app needs" },
  { title: "Plan", text: "We agree on the screens, features and a timeline that fits the app's complexity.", get: "Features, screens and a timeline" },
  { title: "Build", text: "I build the app, the admin panel and the backend, and share progress as it grows.", get: "Regular progress you can try" },
  { title: "Launch and support", text: "I publish the app to the stores and maintain it after launch.", get: "A live app and 3 months of maintenance" },
] as const;

export const reasons = [
  { title: "You talk to the person building it", text: "No account managers. Your questions reach the developer directly." },
  { title: "The whole product from one person", text: "The customer app, the admin panel and the backend, built to fit together." },
  { title: "You see progress as it grows", text: "Updates as features land, so there are no surprises at the end." },
  { title: "Support after launch", text: "Publishing to the stores and 3 months of maintenance are included." },
] as const;

export const faqs = [
  {
    q: "What kind of projects do you take on?",
    a: "Mobile apps, websites and web apps, business software like CRMs and admin panels, backends and APIs, and AI features. Often all of them for one product.",
  },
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
    q: "Can you build for both Android and iOS?",
    a: "Yes. I build with React Native, so one app runs on Android and iOS, and I publish it to both stores.",
  },
  {
    q: "Which technologies do you use?",
    a: "React Native for Android and iOS apps, React and Next.js for the web, and Node.js for backends and APIs.",
  },
  {
    q: "Can you add AI features to my app?",
    a: "Yes. I've built AI chat and voice conversations with speech transcription and spoken replies, as in SPOKI.",
  },
  {
    q: "How do we start?",
    a: "Message me on WhatsApp, email me, or send the enquiry form with a few lines about your idea. We'll set up a call to talk it through.",
  },
] as const;
