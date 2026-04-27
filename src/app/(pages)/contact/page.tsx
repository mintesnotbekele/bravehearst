"use client";

import { useState } from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  Mail, Phone, Briefcase, Newspaper, Users, Building2,
  TrendingUp, Stethoscope, MapPin, Clock, Send, 
  //Facebook,
  //Twitter, Instagram, Linkedin, 
  ArrowRight, CheckCircle,
} from "lucide-react";
import contactData from "@/data/contact.json";
import { cn } from "@/lib/utils";
import { getContactsData } from "@/data/data";
import { PageWrapper } from "@/components/layout/PageWrapper";

const iconMap: Record<string, any> = {
  mail: Mail,
  phone: Phone,
  briefcase: Briefcase,
  newspaper: Newspaper,
  users: Users,
  building: Building2,
  "trending-up": TrendingUp,
  stethoscope: Stethoscope,
};

const socialIconMap: Record<string, any> = {
  // Facebook,
  // Twitter,
  // Instagram,
  // LinkedIn: Linkedin,
};

export default function ContactPage() {

    const [formData, setFormData] = useState({
      type: "general",
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
    const [submitted, setSubmitted] = useState(false);
  
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      // Demo: In production, this would send to your backend/email service
      console.log("Form submitted:", formData);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    };
  
    const contactData = getContactsData();

  return (
    <PageWrapper>
      <div className="min-h-screen">
      {/* Hero */}
       <section className="section-lg bg-gradient-to-br from-brand-50 via-health-50/30 to-bg dark:from-brand-950/20 dark:via-health-950/10 dark:to-bg">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-balance animate-fade-up">
              {contactData.hero.title}
            </h1>
            <p className="mt-6 text-2xl font-medium text-brand-600 dark:text-brand-400 animate-fade-up [animation-delay:100ms]">
              {contactData.hero.subtitle}
            </p>
            <p className="mt-6 text-lg text-text-muted animate-fade-up [animation-delay:200ms]">
              {contactData.hero.description}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact Methods */}
       <section className="section">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {contactData.contactMethods.map((method, i) => {
              const Icon = iconMap[method.icon];
              return (
                <a
                  key={method.id}
                  href={
                    method.type === "email"
                      ? `mailto:${method.contact}`
                      : `tel:${method.contact}`
                  }
                  className="card p-6 group hover:shadow-lg transition-all animate-fade-up"
                  style={{ animationDelay: `${i * 75}ms` }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30 mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-6 w-6 text-brand-600 dark:text-brand-400" />
                  </div>
                  <h3 className="font-semibold text-text mb-2">
                    {method.title}
                  </h3>
                  <p className="text-sm text-text-muted mb-3 leading-relaxed">
                    {method.description}
                  </p>
                  <p className="text-sm font-medium text-brand-600 dark:text-brand-400">
                    {method.contact}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ways to Help */}
     <section className="section bg-bg-subtle">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <div className="badge badge-action mb-4 mx-auto">Ways to Help</div>
            <h2 className="mb-4">Make a Difference</h2>
            <p className="text-lg text-text-muted">
              There are many ways to support our mission. Find the one that fits you.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {contactData.waysToHelp.map((way, i) => {
              const Icon = iconMap[way.icon];
              return (
                <div
                  key={way.id}
                  className="card p-8 animate-scale-in"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-brand mb-6">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{way.title}</h3>
                  <p className="text-text-muted mb-6 leading-relaxed">
                    {way.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {way.benefits.map((benefit, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-text-muted"
                      >
                        <CheckCircle className="h-5 w-5 shrink-0 text-success mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={way.cta.href}
                    className="inline-flex items-center gap-2 font-semibold text-brand-600 dark:text-brand-400 hover:gap-3 transition-all"
                  >
                    {way.cta.text}
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section> 

      {/* Contact Form */}
       <section id="contact-form" className="section">
              <div className="container">
                <div className="mx-auto max-w-3xl">
                  <div className="text-center mb-12">
                    <div className="badge badge-brand mb-4 mx-auto">Send a Message</div>
                    <h2 className="mb-4">We'd Love to Hear From You</h2>
                    <p className="text-lg text-text-muted">
                      Fill out the form below and we'll get back to you within 24 hours.
                    </p>
                  </div>
      
                  <div className="card p-8 md:p-12">
                    {submitted ? (
                      <div className="text-center py-12 animate-scale-in">
                        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
                          <CheckCircle className="h-10 w-10 text-success" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3">Message Sent!</h3>
                        <p className="text-text-muted">
                          Thank you for reaching out. We'll respond within 24 hours.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Inquiry Type */}
                        <div>
                          <label
                            htmlFor="type"
                            className="mb-2 block text-sm font-medium text-text"
                          >
                            What is this regarding? *
                          </label>
                          <select
                            id="type"
                            required
                            value={formData.type}
                            onChange={(e) =>
                              setFormData({ ...formData, type: e.target.value })
                            }
                            className={cn(
                              "w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text",
                              "transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                            )}
                          >
                            <option value="general">General Inquiry</option>
                            <option value="volunteer">Volunteer Application</option>
                            <option value="partnership">Partnership Opportunity</option>
                            <option value="patient">Patient Support</option>
                            <option value="media">Media/Press</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
      
                        {/* Name & Email */}
                        <div className="grid gap-6 md:grid-cols-2">
                          <div>
                            <label
                              htmlFor="name"
                              className="mb-2 block text-sm font-medium text-text"
                            >
                              Full Name *
                            </label>
                            <input
                              id="name"
                              type="text"
                              required
                              value={formData.name}
                              onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                              }
                              placeholder="John Doe"
                              className={cn(
                                "w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text",
                                "placeholder:text-text-muted/50",
                                "transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                              )}
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="email"
                              className="mb-2 block text-sm font-medium text-text"
                            >
                              Email Address *
                            </label>
                            <input
                              id="email"
                              type="email"
                              required
                              value={formData.email}
                              onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                              }
                              placeholder="john@example.com"
                              className={cn(
                                "w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text",
                                "placeholder:text-text-muted/50",
                                "transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                              )}
                            />
                          </div>
                        </div>
      
                        {/* Phone & Subject */}
                        <div className="grid gap-6 md:grid-cols-2">
                          <div>
                            <label
                              htmlFor="phone"
                              className="mb-2 block text-sm font-medium text-text"
                            >
                              Phone (optional)
                            </label>
                            <input
                              id="phone"
                              type="tel"
                              value={formData.phone}
                              onChange={(e) =>
                                setFormData({ ...formData, phone: e.target.value })
                              }
                              placeholder="+251 9XX XXX XXX"
                              className={cn(
                                "w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text",
                                "placeholder:text-text-muted/50",
                                "transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                              )}
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="subject"
                              className="mb-2 block text-sm font-medium text-text"
                            >
                              Subject *
                            </label>
                            <input
                              id="subject"
                              type="text"
                              required
                              value={formData.subject}
                              onChange={(e) =>
                                setFormData({ ...formData, subject: e.target.value })
                              }
                              placeholder="Brief subject line"
                              className={cn(
                                "w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text",
                                "placeholder:text-text-muted/50",
                                "transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                              )}
                            />
                          </div>
                        </div>
      
                        {/* Message */}
                        <div>
                          <label
                            htmlFor="message"
                            className="mb-2 block text-sm font-medium text-text"
                          >
                            Message *
                          </label>
                          <textarea
                            id="message"
                            required
                            rows={6}
                            value={formData.message}
                            onChange={(e) =>
                              setFormData({ ...formData, message: e.target.value })
                            }
                            placeholder="Tell us more about your inquiry..."
                            className={cn(
                              "w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-text resize-none",
                              "placeholder:text-text-muted/50",
                              "transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                            )}
                          />
                        </div>
      
                        {/* Submit */}
                        <button
                          type="submit"
                          className={cn(
                            "flex w-full items-center justify-center gap-2 rounded-xl",
                            "bg-gradient-brand px-6 py-4 text-lg font-semibold text-white shadow-lg",
                            "transition-all hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                          )}
                        >
                          <Send className="h-5 w-5" />
                          Send Message
                        </button>
      
                        <p className="text-center text-xs text-text-muted">
                          We typically respond within 24 hours during business days.
                        </p>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </section>
              {/* Office Locations */}
                  <section className="section bg-bg-subtle">
                    <div className="container">
                      <div className="mx-auto max-w-3xl text-center mb-12">
                        <div className="badge badge-health mb-4 mx-auto">Our Offices</div>
                        <h2 className="mb-4">Visit Us</h2>
                      </div>
            
                      <div className="grid gap-8 md:grid-cols-3">
                        {contactData.offices.map((office, i) => (
                          <div
                            key={office.city}
                            className="card p-6 animate-fade-up"
                            style={{ animationDelay: `${i * 100}ms` }}
                          >
                            <div className="mb-4">
                              <h3 className="text-xl font-bold mb-1">{office.city}</h3>
                              <p className="text-sm text-brand-600 dark:text-brand-400 font-medium">
                                {office.type}
                              </p>
                            </div>
            
                            <div className="space-y-3 text-sm text-text-muted">
                              <div className="flex items-start gap-2">
                                <MapPin className="h-5 w-5 shrink-0 mt-0.5" />
                                <p className="whitespace-pre-line">{office.address}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="h-5 w-5 shrink-0" />
                                <a
                                  href={`tel:${office.phone}`}
                                  className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                                >
                                  {office.phone}
                                </a>
                              </div>
                              <div className="flex items-center gap-2">
                                <Mail className="h-5 w-5 shrink-0" />
                                <a
                                  href={`mailto:${office.email}`}
                                  className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                                >
                                  {office.email}
                                </a>
                              </div>
                              <div className="flex items-start gap-2">
                                <Clock className="h-5 w-5 shrink-0 mt-0.5" />
                                <p>{office.hours}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                     {/* Social Media */}
                     
                     {/* <section className="section">
                          <div className="container">
                            <div className="mx-auto max-w-3xl text-center">
                              <h2 className="mb-6">Follow Our Journey</h2>
                              <p className="text-lg text-text-muted mb-8">
                                Stay connected and see the daily impact of our work.
                              </p>
                  
                              <div className="flex flex-wrap items-center justify-center gap-4">
                                {contactData.socialMedia.map((social) => {
                                  const Icon = socialIconMap[social.platform];
                                  return (
                                    <a
                                      key={social.platform}
                                      href={social.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className={cn(
                                        "flex items-center gap-3 rounded-xl border border-border bg-bg-elevated px-6 py-4",
                                        "transition-all hover:border-brand-300 hover:shadow-md hover:scale-105"
                                      )}
                                    >
                                      <Icon className="h-6 w-6 text-text-muted" />
                                      <div className="text-left">
                                        <p className="text-sm font-semibold text-text">
                                          {social.platform}
                                        </p>
                                        <p className="text-xs text-text-muted">
                                          {social.handle}
                                        </p>
                                      </div>
                                    </a>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </section> */}
    </div>  
    </PageWrapper>
  );
}