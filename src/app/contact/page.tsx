"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { siteConfig } from "@/config/site";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  Calendar,
  ShieldCheck,
  ChevronDown,
  HelpCircle,
  Copy,
  Check,
  Globe,
} from "lucide-react";

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState<"form" | "scheduler">("form");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    services: [] as string[],
    budget: "$50k - $100k",
    message: "",
  });

  const [selectedTime, setSelectedTime] = useState<string | null>("10:00 AM PST");
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const availableServices = [
    "Cloud Architecture",
    "Full-Stack Web App",
    "AI & LLM Integration",
    "Security & SOC2 Audit",
    "Legacy Modernization",
  ];

  const budgetOptions = ["$25k - $50k", "$50k - $100k", "$100k+"];

  const timeSlots = ["09:00 AM PST", "10:00 AM PST", "01:30 PM PST", "03:00 PM PST"];

  const faqs = [
    {
      q: "How quickly can your engineering team start?",
      a: "Depending on your project scope, we can assemble a dedicated pod of senior software architects within 5 to 10 business days.",
    },
    {
      q: "Do you sign Mutual Non-Disclosure Agreements (NDAs)?",
      a: "Yes. We execute standard enterprise NDAs prior to any initial technical architecture review or code audit.",
    },
    {
      q: "What engineering engagement models do you offer?",
      a: "We offer fixed-scope project delivery, dedicated engineering pod augmentation, and retainer-based principal architecture advisory.",
    },
    {
      q: "Where are your engineering pods located?",
      a: "Our core engineering leadership is based in San Francisco, New York, and London, providing full multi-timezone support.",
    },
  ];

  const toggleService = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.name) return;

    setIsSubmitting(true);
    try {
      await fetch("https://formsubmit.co/ajax/teamcodyxweb@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          _subject: `New Project Inquiry from ${formData.name} (${formData.company || "CodyxWeb Site"})`,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          services: formData.services.length ? formData.services.join(", ") : "General Technical Audit",
          message: formData.message,
        }),
      });
    } catch (err) {
      console.error("Form submit error", err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(siteConfig.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="relative overflow-hidden bg-white text-zinc-950 pb-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <Container className="pt-8 md:pt-12">
        <Breadcrumb items={[{ label: "Contact Us" }]} className="mb-8" />

        <AnimatedReveal direction="up">
          <SectionHeader
            badge="Get in Touch"
            title="Let's Build Something Exceptional Together"
            description="Have a complex technical challenge, cloud migration roadmap, or enterprise project in mind? Our principal architects respond within 4 business hours."
            align="center"
          />
        </AnimatedReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          {/* Left Column: Direct Info, Map Placeholder & FAQ */}
          <div className="lg:col-span-5 space-y-6">
            {/* SLA Response Badge */}
            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 flex items-center gap-3">
              <Clock className="h-5 w-5 text-emerald-600 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wider">
                  Guaranteed 4-Hour Response SLA
                </h4>
                <p className="text-xs text-emerald-800">
                  Every technical inquiry is routed directly to a senior principal architect.
                </p>
              </div>
            </div>

            {/* Direct Contact Details Cards */}
            <div className="space-y-4">
              {/* Email */}
              <Card variant="glass" className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-900 border border-zinc-200">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-zinc-600 font-medium block">Direct Email</span>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-bold text-sm text-zinc-950 hover:underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={copyEmail}
                  className="h-8 w-8 text-zinc-500 hover:text-zinc-950"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                </Button>
              </Card>

              {/* Phone */}
              <Card variant="glass" className="p-5 flex items-center gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-900 border border-zinc-200">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs text-zinc-600 font-medium block">Phone Hotline</span>
                  <a href={`tel:${siteConfig.contact.phone}`} className="font-bold text-sm text-zinc-950 hover:underline">
                    {siteConfig.contact.phone}
                  </a>
                </div>
              </Card>

              {/* Office Location */}
              <Card variant="glass" className="p-5 flex items-center gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-900 border border-zinc-200">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs text-zinc-600 font-medium block">Delhi,110096</span>
                  <span className="font-semibold text-xs text-zinc-800 leading-tight block">
                    {siteConfig.contact.address}
                  </span>
                </div>
              </Card>
            </div>

            {/* Interactive Embedded Map Placeholder */}
            <div className="rounded-3xl border border-zinc-200 bg-zinc-950 text-white p-6 shadow-md relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-emerald-400" />
                  <span className="font-bold text-xs">Delhi</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-400"></span>
              </div>
              <div className="h-32 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xs text-zinc-400 font-mono relative overflow-hidden">
                <div className="absolute inset-0 bg-dot-pattern opacity-30" />
                <span className="relative z-10 font-semibold text-emerald-400 flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 animate-bounce" />
                </span>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="pt-6 border-t border-zinc-200/80">
              <h3 className="text-sm font-bold text-zinc-950 uppercase tracking-wider mb-4 flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-zinc-600" />
                Frequently Asked Intake Questions
              </h3>

              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="rounded-2xl border border-zinc-200 bg-zinc-50/50 overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full text-left p-4 flex items-center justify-between text-xs font-bold text-zinc-900 hover:bg-zinc-100/60 transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-zinc-500 transition-transform ${openFaq === idx ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                    {openFaq === idx && (
                      <div className="px-4 pb-4 pt-1 text-xs text-zinc-600 leading-relaxed border-t border-zinc-100">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Tabbed Form & Meeting Scheduler */}
          <div className="lg:col-span-7">
            <Card variant="default" className="p-6 sm:p-10 shadow-lg border-zinc-200/90">
              {/* Tab Switcher */}
              <div className="flex items-center justify-center gap-2 mb-8 p-1 rounded-full bg-zinc-100">
                <button
                  type="button"
                  onClick={() => setActiveTab("form")}
                  className={`flex-1 py-2 text-xs font-bold rounded-full transition-all ${activeTab === "form" ? "bg-zinc-950 text-white shadow-xs" : "text-zinc-600 hover:text-zinc-950"
                    }`}
                >
                  Technical Inquiry Form
                </button>
                {/* <button
                  type="button"
                  onClick={() => setActiveTab("scheduler")}
                  className={`flex-1 py-2 text-xs font-bold rounded-full transition-all ${activeTab === "scheduler" ? "bg-zinc-950 text-white shadow-xs" : "text-zinc-600 hover:text-zinc-950"
                    }`}
                >
                  Book 30-Min Strategy Call
                </button> */}
              </div>

              {activeTab === "scheduler" ? (
                /* Meeting Scheduler UI */
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-zinc-950 mb-1">Book 30-Min Architecture Call</h3>
                    <p className="text-xs text-zinc-600">Select a time slot with our principal cloud architect.</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-3">
                    <label className="block text-xs font-bold text-zinc-900 flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-emerald-600" /> Select Available Time Slot
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          type="button"
                          key={slot}
                          onClick={() => setSelectedTime(slot)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all text-center ${selectedTime === slot
                            ? "bg-zinc-950 text-white border-zinc-950 shadow-2xs"
                            : "bg-white text-zinc-800 border-zinc-200 hover:bg-zinc-100"
                            }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-900 mb-1.5">Your Name</label>
                      <input
                        type="text"
                        placeholder="Alex Morgan"
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 bg-zinc-50/50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-900 mb-1.5">Work Email</label>
                      <input
                        type="email"
                        placeholder="alex@company.com"
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 bg-zinc-50/50"
                      />
                    </div>
                  </div>

                  <Button variant="primary" size="lg" className="w-full justify-center shadow-md">
                    Confirm Strategy Call ({selectedTime})
                  </Button>
                </div>
              ) : submitted ? (
                /* Submitted State */
                <div className="py-12 text-center space-y-4">
                  <div className="h-16 w-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-zinc-950">Inquiry Received</h3>
                  <p className="text-sm text-zinc-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-zinc-950">{formData.name}</strong>. A principal architect will review your project requirements and email <strong className="text-zinc-950">{formData.email}</strong> within 4 business hours.
                  </p>
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        company: "",
                        phone: "",
                        services: [],
                        budget: "$50k - $100k",
                        message: "",
                      });
                    }}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                /* Standard Technical Inquiry Form */
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-zinc-950 mb-1">Schedule Technical Audit</h3>
                    <p className="text-xs text-zinc-600">Fill out the fields below for an initial technical proposal.</p>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-900 mb-1.5">
                        Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Sarah Jenkins"
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 bg-zinc-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-900 mb-1.5">
                        Work Email <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="sarah@company.com"
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 bg-zinc-50/50"
                      />
                    </div>
                  </div>

                  {/* Company & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-900 mb-1.5">Company / Organization</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Acme Corp"
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 bg-zinc-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-900 mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 1234567890"
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 bg-zinc-50/50"
                      />
                    </div>
                  </div>

                  {/* Service Interest Checkboxes */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-900 mb-2">
                      Capabilities Needed (Select all that apply)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {availableServices.map((service) => {
                        const isSelected = formData.services.includes(service);
                        return (
                          <button
                            type="button"
                            key={service}
                            onClick={() => toggleService(service)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${isSelected
                              ? "bg-zinc-950 text-white shadow-2xs"
                              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200/70"
                              }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget Selector
                  <div>
                    <label className="block text-xs font-semibold text-zinc-900 mb-2">Estimated Project Budget</label>
                    <div className="grid grid-cols-3 gap-2">
                      {budgetOptions.map((opt) => (
                        <button
                          type="button"
                          key={opt}
                          onClick={() => setFormData({ ...formData, budget: opt })}
                          className={`py-2 rounded-xl text-xs font-semibold border transition-all text-center ${
                            formData.budget === opt
                              ? "bg-zinc-950 text-white border-zinc-950 shadow-2xs"
                              : "bg-zinc-50 text-zinc-700 border-zinc-200 hover:bg-zinc-100"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div> */}

                  {/* Message / Scope Details */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-900 mb-1.5">Project Scope / Technical Requirements</label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your current tech stack, cloud requirements, or target completion date..."
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 bg-zinc-50/50 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    variant="primary"
                    size="lg"
                    type="submit"
                    isLoading={isSubmitting}
                    className="w-full justify-center shadow-md"
                    rightIcon={<Send className="h-4 w-4" />}
                  >
                    Submit Technical Inquiry
                  </Button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-500 pt-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Strict confidentiality & Mutual NDA guaranteed.</span>
                  </div>
                </form>
              )}
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
