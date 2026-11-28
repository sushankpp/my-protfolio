import { profile } from "@/data/profile";

const email = profile.socials.find((s) => s.key === "email")!;

export const contactData = {
  label: "Contact",
  title: "Let's build something",
  titleAccent: "together.",
  intro:
    "Have a project, a job opening or just an idea? Send me a message and I will reply as soon as I can.",
  location: "Kathmandu, Nepal",
  email: { address: email.handle, href: email.href },
  socials: profile.socials.filter((s) => s.key !== "email"),
};

export type ContactData = typeof contactData;
