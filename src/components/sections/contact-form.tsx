"use client";

import * as React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail, Clock, Lock, Loader2, Send, CheckCircle2 } from "lucide-react";
import { SITE } from "@/lib/site";
import { submitContactForm } from "@/lib/contact";

const SERVICE_OPTIONS = [
  {
    group: "Security Services",
    items: [
      "Web Application Security",
      "Mobile Application Security",
      "Cloud Security",
      "Firewall & Infrastructure Security",
      "IoT/OT Security",
      "Firmware Security Assessment",
      "Hardware Security Testing",
      "API Security Assessment",
      "OT and Industrial Cybersecurity",
      "Red Team Assessment",
      "Penetration Testing",
      "Custom Security Research",
    ],
  },
  {
    group: "Product Security & Compliance",
    items: [
      "EU Cyber Resilience Act Readiness",
      "IEC 62443 Security Assessment",
      "Secure Product Development",
      "Security Architecture Review",
    ],
  },
  {
    group: "Testing packages",
    items: ["Standard Security Testing", "Hybrid Security Testing", "Offensive Security Testing"],
  },
];

export function ContactForm() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [service, setService] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [honeypot, setHoneypot] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const result = await submitContactForm(
      { name, email, company, service, message },
      honeypot
    );
    if (result.ok) {
      toast.success("Request received - we'll respond within 24 hours.");
      setSubmitted(true);
      setName("");
      setEmail("");
      setCompany("");
      setService("");
      setMessage("");
    } else {
      toast.error(result.error || "Submission failed");
    }
    setSubmitting(false);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Info column */}
      <div className="lg:col-span-5">
        <p className="text-sm font-semibold text-brand">
          Get in touch
        </p>
        <h2 className="mt-3 text-[clamp(1.75rem,1.35rem+1.5vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-fg-0">
          Ready to find your real attack surface?
        </h2>
        <p className="mt-4 text-lg text-fg-1">
          Tell us what you&apos;re building. We&apos;ll tell you how we&apos;d
          break it - and how to stop us.
        </p>
        <div className="mt-8 border-t border-line-1">
          <div className="flex items-start gap-4 border-b border-line-1 py-4">
            <Mail aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <div className="text-sm text-fg-2">
                Email
              </div>
              <a
                href={`mailto:${SITE.email}`}
                className="text-sm font-semibold hover:text-primary"
              >
                {SITE.email}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-4 border-b border-line-1 py-4">
            <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <div className="text-sm text-fg-2">
                Response Time
              </div>
              <div className="text-sm font-semibold">{SITE.responseTime}</div>
            </div>
          </div>
          <div className="flex items-start gap-4 border-b border-line-1 py-4">
            <Lock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <div>
              <div className="text-sm text-fg-2">
                Confidentiality
              </div>
              <div className="text-sm font-semibold">NDA and strict OPSEC</div>
            </div>
          </div>
        </div>
      </div>

      {/* Form column */}
      <div className="lg:col-span-7">
        <div className="border border-line-1 bg-bg-1 p-6 sm:p-8">
          {submitted ? (
            <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-12 w-12 text-primary" />
              <h3 className="mt-4 text-xl font-bold">Request received</h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Thanks - our team will respond within 24 hours. Check your
                inbox for a confirmation.
              </p>
              <Button
                variant="outline"
                className="mt-5"
                onClick={() => setSubmitted(false)}
              >
                Send another request
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot spam trap - hidden from real users */}
              <input
                type="text"
                id="website"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                autoComplete="off"
                tabIndex={-1}
                aria-hidden="true"
                className="absolute left-[-9999px] h-0 w-0 opacity-0"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="name"
                    className="text-sm font-medium text-fg-0"
                  >
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="email"
                    className="text-sm font-medium text-fg-0"
                  >
                    Work Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="jane@company.com"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="company"
                  className="text-sm font-medium text-fg-0"
                >
                  Company
                </Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company Inc."
                />
              </div>
              <div className="space-y-1.5">
                <Label id="service-label" htmlFor="service" className="text-sm font-medium text-fg-0">
                  Service Interest
                </Label>
                <Select value={service} onValueChange={setService}>
                  <SelectTrigger id="service" aria-labelledby="service-label service" className="w-full">
                    <SelectValue placeholder="Select a service…" />
                  </SelectTrigger>
                  <SelectContent>
                    {SERVICE_OPTIONS.map((group) => (
                      <SelectGroup key={group.group}>
                        <SelectLabel>{group.group}</SelectLabel>
                        {group.items.map((item) => (
                          <SelectItem key={item} value={item}>
                            {item}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label
                  htmlFor="message"
                  className="text-sm font-medium text-fg-0"
                >
                  Tell us about your project
                </Label>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  placeholder="What are you building? Which systems are in scope? Any compliance drivers?"
                />
                <p className="text-xs text-muted-foreground">
                  Keep this high level - we sign a mutual NDA before any
                  sensitive technical detail is shared.
                </p>
              </div>
              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="w-full"
              >
                {submitting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Send className="mr-2 h-4 w-4" />
                )}
                {submitting ? "Sending…" : "Send Message"}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                By submitting, you agree to be contacted about your request.
                Your enquiry is used only to respond to you - see our{" "}
                <a href="/privacy-policy" className="underline hover:text-primary">
                  Privacy Policy
                </a>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
