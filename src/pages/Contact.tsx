import { useState, type ChangeEvent, type FormEvent } from "react";
import { Code2, Link as LinkIcon, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";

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
    <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-green">$ Get In Touch</p>
      <h1 className="text-3xl font-extrabold text-bright">Contact Me</h1>
      <p className="mb-10 mt-3 text-sm leading-7 text-muted">
        Open to junior software engineer roles and freelance projects. Let&apos;s talk.
      </p>

      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        <div className="space-y-3">
          {contactItems.map((item) => {
            const Icon = item.icon;
            const content = (
              <Card className="transition-colors hover:border-border-bright">
                <CardContent className="flex items-center gap-4 p-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-border-bright bg-background text-green">
                    <Icon aria-hidden="true" size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold text-green">{item.title}</span>
                    <span className="block break-words text-sm text-muted">{item.value}</span>
                  </span>
                </CardContent>
              </Card>
            );
            return item.href ? (
              <a
                className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green"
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

        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="contact-name">Your Name</label>
          <input
            className="rounded-md border border-border bg-panel px-3.5 py-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-green focus:ring-2 focus:ring-green/10"
            id="contact-name"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <label className="sr-only" htmlFor="contact-email">Your Email</label>
          <input
            className="rounded-md border border-border bg-panel px-3.5 py-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-green focus:ring-2 focus:ring-green/10"
            id="contact-email"
            name="email"
            type="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <label className="sr-only" htmlFor="contact-message">Your Message</label>
          <textarea
            className="min-h-36 resize-y rounded-md border border-border bg-panel px-3.5 py-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-green focus:ring-2 focus:ring-green/10"
            id="contact-message"
            name="message"
            placeholder="Your Message"
            rows={6}
            value={formData.message}
            onChange={handleChange}
            required
          />
          <Button type="submit">Send Message</Button>
          {submitted && (
            <p className="text-xs text-green" role="status">
              Opening your email client...
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
