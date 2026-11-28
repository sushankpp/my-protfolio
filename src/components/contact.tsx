import { Mail, MapPin } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { Container } from "@/components/ui/container";
import { contactData, type ContactData } from "@/data/contact";
import { ContactForm } from "./contact/contact-form";

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
} as const;

export function Contact({ data = contactData }: { data?: ContactData }) {
  return (
    <section id="contact" className="scroll-mt-24 pb-16 md:pb-24">
      <Container>
        <div className="border-t border-muted pt-8 dark:border-muted-foreground md:pt-10">
          <p className="text-xs font-semibold uppercase tracking-[2px] text-primary">
            {data.label}
          </p>
          <h2 className="mt-2 text-[32px] font-bold text-foreground md:text-[40px]">
            {data.title}
            <span className="text-primary"> {data.titleAccent}</span>
          </h2>
        </div>

        <div className="relative mt-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            {data.intro && (
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                {data.intro}
              </p>
            )}

            <ul className="mt-8 space-y-4">
              <li>
                <a
                  href={data.email.href}
                  className="group flex items-center gap-3 text-foreground transition-colors hover:text-primary"
                >
                  <span className="flex size-10 items-center justify-center rounded-full border border-border bg-card transition-colors group-hover:border-primary/60">
                    <Mail className="size-4" />
                  </span>
                  <span className="break-all text-[15px]">
                    {data.email.address}
                  </span>
                </a>
              </li>
              {data.location && (
                <li className="flex items-center gap-3 text-foreground">
                  <span className="flex size-10 items-center justify-center rounded-full border border-border bg-card">
                    <MapPin className="size-4" />
                  </span>
                  <span className="text-[15px]">{data.location}</span>
                </li>
              )}
            </ul>

            {data.socials.length > 0 && (
              <ul className="mt-8 flex gap-3">
                {data.socials.map((s) => {
                  const Icon = socialIcons[s.key as keyof typeof socialIcons];
                  return (
                    <li key={s.key}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
                      >
                        <Icon className="size-4" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-3xl bg-primary/15 blur-3xl"
            />
            <div className="rounded-2xl border border-border bg-card p-6 shadow-xl shadow-primary/10 md:p-8">
              <ContactForm fallbackEmail={data.email.address} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
