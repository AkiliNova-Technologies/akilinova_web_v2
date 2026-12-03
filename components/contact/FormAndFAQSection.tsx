"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Mail,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";

import Select, {
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

const budgetOptions = [
  { value: "", label: "Select budget range" },
  { value: "under-1000", label: "Under $1,000" },
  { value: "1000-2999", label: "$1,000 - $2,999" },
  { value: "3000-7499", label: "$3,000 - $7,499" },
  { value: "7500-14999", label: "$7,500 - $14,999" },
  { value: "15000-29999", label: "$15,000 - $29,999" },
  { value: "30000-plus", label: "$30,000+" },
];

const serviceOptions = [
  { value: "", label: "Select a service" },
  { value: "web-dev", label: "Custom Web Development" },
  { value: "mobile-dev", label: "Mobile App Development" },
  { value: "cloud", label: "Cloud Solutions & DevOps" },
  { value: "ai-ml", label: "AI & Machine Learning" },
  { value: "data", label: "Data Engineering & Analytics" },
  { value: "cybersecurity", label: "Cybersecurity & Compliance" },
];

const faqs = [
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on complexity, but most web applications take 4-8 weeks, while mobile apps typically take 6-12 weeks from concept to deployment.",
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer:
      "Yes, we offer comprehensive post-launch support including maintenance, updates, and technical guidance to keep your solution running smoothly.",
  },
  {
    question: "What&apos;s your development process?",
    answer:
      "We follow a structured process: Discovery & Planning, Design & Architecture, Development & Testing, then Deployment & Support.",
  },
  {
    question: "Do you work with startups?",
    answer:
      "Absolutely. We work with startups, SMEs, schools, NGOs, and growing businesses that need scalable digital systems.",
  },
];


export default function FormAndFAQSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    budget: "",
    service: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setSuccess(false);
      setError("");

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          budget: formData.budget,
          serviceInterest: formData.service,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        budget: "",
        service: "",
        message: "",
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">

      <div className="relative mx-auto max-w-7xl px-4 xs:px-5 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">

          <h2 className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl md:text-5xl">
            Tell us about your{" "}
            <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF8A33] bg-clip-text text-transparent">
              next digital project
            </span>
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
            Share your idea, challenge, or system requirement. We&apos;ll help
            you clarify the best technical path forward.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          <div className="rounded-[2rem] bg-card border-gray-100 p-4 border shadow-[0_24px_80px_rgba(15,23,42,0.08)] shadow-3xl backdrop-blur sm:p-5">
            <div className="rounded-[1.5rem] p-5">
              <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>

                  <h3 className="text-2xl font-bold text-gray-950">
                    Send us a message
                  </h3>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-gray-600">
                    Give us enough context to understand what you want to build.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField label="Full Name" required>
                    <Input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="h-11 rounded-md border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus-visible:ring-[#FF6B00]/25"
                      placeholder="Enter your full name"
                    />
                  </FormField>

                  <FormField label="Email Address" required>
                    <Input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="h-11 rounded-md border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus-visible:ring-[#FF6B00]/25"
                      placeholder="Enter your email"
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField label="Phone Number">
                    <Input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="h-11 rounded-md border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus-visible:ring-[#FF6B00]/25"
                      placeholder="+256..."
                    />
                  </FormField>

                  <FormField label="Company Name">
                    <Input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="h-11 rounded-md border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus-visible:ring-[#FF6B00]/25"
                      placeholder="Company or organization"
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField label="Project Budget">
                    <Select
                      value={formData.budget}
                      onValueChange={(value) =>
                        handleSelectChange("budget", value)
                      }
                    >
                      <SelectTrigger className="min-h-11 w-full rounded-md border-gray-200 bg-white text-gray-900 hover:border-[#FF6B00]/60 focus:ring-[#FF6B00]/20">
                        <SelectValue placeholder="Select budget range" />
                      </SelectTrigger>
                      <SelectContent>
                        {budgetOptions
                          .filter((option) => option.value !== "")
                          .map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField label="Service Interested In">
                    <Select
                      value={formData.service}
                      onValueChange={(value) =>
                        handleSelectChange("service", value)
                      }
                    >
                      <SelectTrigger className="min-h-11 w-full rounded-md border-gray-200 bg-white text-gray-900 hover:border-[#FF6B00]/60 focus:ring-[#FF6B00]/20">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {serviceOptions
                          .filter((option) => option.value !== "")
                          .map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </FormField>
                </div>

                <FormField label="Project Details" required>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="min-h-36 resize-none rounded-md border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus-visible:ring-[#FF6B00]/25"
                    placeholder="Tell us what you want to build, improve, automate, or launch..."
                  />
                </FormField>

                {success && (
                  <div className="flex items-start gap-3 rounded-2xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>
                      Message sent successfully. Our team will get back to you
                      soon.
                    </p>
                  </div>
                )}

                {error && (
                  <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="group flex w-full items-center justify-center gap-3 rounded-md bg-gradient-to-r from-[#FF6B00] to-[#FF8A33] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-orange-500/30 disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-gray-100 bg-card p-5 shadow-3xl shadow-[0_24px_80px_rgba(15,23,42,0.07)] backdrop-blur sm:p-7 md:p-8">
              <div className="mb-6">
                
                <h3 className="text-2xl font-bold text-gray-950">
                  Common Questions
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Clear answers before you start a project with us.
                </p>
              </div>

              <div className="space-y-3">
                {faqs.map((faq, index) => (
                  <div
                    key={faq.question}
                    className="group rounded-2xl border border-gray-100 bg-gradient-to-b from-white to-gray-50/60 p-4 transition-all duration-300 hover:border-[#FF6B00]/30"
                  >
                    <div className="flex gap-3">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-[#FF6B00]/10 text-sm font-bold text-[#FF6B00]">
                        {index + 1}
                      </div>

                      <div>
                        <h4 className="font-bold leading-6 text-gray-950 transition-colors group-hover:text-[#FF6B00]">
                          {faq.question}
                        </h4>

                        <p className="mt-2 text-sm leading-6 text-gray-600">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

function FormField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-800">
        {label} {required && <span className="text-[#FF6B00]">*</span>}
      </label>
      {children}
    </div>
  );
}