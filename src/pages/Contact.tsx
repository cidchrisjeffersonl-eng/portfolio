import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowDownRight, ArrowUpRight, Code2, Link as LinkIcon, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

type ContactForm = {
  name: string;
  email: string;
  message: string;
};

const contactItems = [
  {
    icon: Mail,
    title: "Email",
    value: "cidchrisjeffersonl@gmail.com",
    href: "mailto:cidchrisjeffersonl@gmail.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+63 924 554 2490",
    href: "tel:+639245542490",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Marikina City, Philippines",
  },
  {
    icon: LinkIcon,
    title: "LinkedIn",
    value: "chris-jefferson-cid-5850b2399",
    href: "https://linkedin.com/in/chris-jefferson-cid-5850b2399",
  },
  {
    icon: Code2,
    title: "GitHub",
    value: "cidchrisjeffersonl-eng",
    href: "https://github.com/cidchrisjeffersonl-eng",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState<ContactForm>({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
    setSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
    );
    window.location.href = `mailto:cidchrisjeffersonl@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <section className="page-shell">
      <div className="mb-12 border-b border-bright/25 pb-6">
        <p className="eyebrow mb-3">06 / Open channel</p>
        <h1 className="section-title">Good work<br />starts somewhere.</h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-foreground">
          Open to junior software engineer roles and freelance projects. Let&apos;s talk.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-4">Direct coordinates</p>
          <div className="border-t border-bright/25">
            {contactItems.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="group flex items-center gap-4 border-b border-border py-4 transition-colors hover:bg-green/20">
                  <span className="grid size-10 shrink-0 place-items-center border border-border-bright bg-panel text-bright transition-colors group-hover:border-bright group-hover:bg-green">
                    <Icon aria-hidden="true" size={17} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="eyebrow block text-[9px]">{item.title}</span>
                    <span className="mt-1 block break-words text-sm text-bright">{item.value}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="text-amber" size={14} />
                </div>
              );
              return item.href ? (
                <a
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
                  href={item.href}
                  key={item.title}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {content}
                </a>
              ) : (
                <div key={item.title}>{content}</div>
              );
            })}
          </div>
          <p className="eyebrow mt-6 max-w-sm leading-6">
            Based in Marikina City, Philippines.
          </p>
        </div>

        <Card className="rounded-none border-bright/25 p-5 shadow-[7px_7px_0_0_rgba(23,32,25,0.1)] sm:p-8">
          <div className="mb-6 flex items-start justify-between border-b border-border pb-4">
            <div>
              <p className="eyebrow mb-2">Transmission form / 01</p>
              <h2 className="text-xl font-semibold tracking-tight text-bright">Send a message</h2>
            </div>
            <span className="grid size-9 place-items-center border border-bright bg-green text-bright">
              <ArrowDownRight aria-hidden="true" size={15} />
            </span>
          </div>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <label className="eyebrow" htmlFor="contact-name">01 / Your name</label>
            <input
              className="border border-border bg-background px-3.5 py-3 text-sm text-bright outline-none transition placeholder:text-muted/70 focus:border-bright focus:ring-2 focus:ring-amber/20"
              id="contact-name"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <label className="eyebrow" htmlFor="contact-email">02 / Email address</label>
            <input
              className="border border-border bg-background px-3.5 py-3 text-sm text-bright outline-none transition placeholder:text-muted/70 focus:border-bright focus:ring-2 focus:ring-amber/20"
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <label className="eyebrow" htmlFor="contact-message">03 / Message</label>
            <textarea
              className="min-h-36 resize-y border border-border bg-background px-3.5 py-3 text-sm text-bright outline-none transition placeholder:text-muted/70 focus:border-bright focus:ring-2 focus:ring-amber/20"
              id="contact-message"
              name="message"
              placeholder="What are you building?"
              rows={6}
              value={formData.message}
              onChange={handleChange}
              required
            />
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button type="submit">Send transmission <ArrowDownRight aria-hidden="true" size={14} /></Button>
              {submitted && (
                <p className="text-xs text-bright" role="status">
                  Opening your email client...
                </p>
              )}
            </div>
          </form>
        </Card>
      </div>
    </section>
  );
}
