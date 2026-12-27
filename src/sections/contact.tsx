import { Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { BrandIcon } from "@/components/icons/brand-icon";
import { SmartLink } from "@/components/ui/smart-link";
import { site } from "@/data/site";

export function Contact() {
  const { github, linkedin, email } = site.links;
  const rows = [
    { label: "GitHub", href: github, value: github?.replace(/^https?:\/\/(www\.)?/, "") ?? "Link to be added", icon: <BrandIcon name="github" /> },
    { label: "LinkedIn", href: linkedin, value: linkedin?.replace(/^https?:\/\/(www\.)?/, "") ?? "Link to be added", icon: <BrandIcon name="linkedin" /> },
    { label: "Email", href: email && `mailto:${email}`, value: email ?? "Address to be added", icon: <Mail size={22} aria-hidden="true" /> },
  ];
  return (
    <section id="contact" className="section bg-deep">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <h2 className="heading">Contact</h2>
          <p className="mt-5 max-w-md text-lg text-mist">For projects, internships or a question about any of the work here.</p>
          <ul className="mt-9 grid gap-2">
            {rows.map((row) => (
              <li key={row.label}>
                <SmartLink href={row.href} placeholder={`${row.label} not added yet`} className="flex items-center gap-4 rounded-xl py-2 pr-4 text-left transition-colors hover:text-cyan">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-panel text-cyan">{row.icon}</span>
                  <span>
                    <span className="block text-lg font-semibold">{row.label}</span>
                    <span className="block break-all text-mist">{row.value}</span>
                  </span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
