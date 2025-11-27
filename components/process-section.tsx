"use client"

import { ScrollReveal } from "./scroll-reveal"
import { MessageCircle, FileText, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ProcessSection() {
  const steps = [
    {
      number: "01",
      icon: MessageCircle,
      title: "Schedule a Quick WhatsApp Intro",
      description: "A brief, no-pressure conversation to understand your investment goals and preferences",
    },
    {
      number: "02",
      icon: FileText,
      title: "Get Curated Properties + ROI Sheet",
      description: "Receive handpicked options with detailed 5-10 year return projections tailored to you",
    },
    {
      number: "03",
      icon: CheckCircle,
      title: "Secure Your Investment Transparently",
      description: "Full guidance through every step with complete clarity on costs and process",
    },
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-sans text-sm uppercase tracking-widest mb-4">For US Buyers</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4">
              Start-to-Finish Help
            </h2>
            <p className="text-muted-foreground font-sans max-w-xl mx-auto">
              A simple 3-step process designed to remove confusion and build confidence
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => (
            <ScrollReveal key={index} delay={index * 150}>
              <div className="relative luxury-card bg-card p-8 rounded-xl border border-border/50 hover:border-primary/30 group h-full">
                {/* Step number */}
                <div className="absolute -top-4 left-8 bg-primary text-primary-foreground text-sm font-sans font-bold px-4 py-1 rounded-full">
                  Step {step.number}
                </div>

                <div className="pt-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <step.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-serif font-medium text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground font-sans text-sm leading-relaxed">{step.description}</p>
                </div>

                {/* Connector line for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary/30 to-transparent" />
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={500}>
          <div className="text-center">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground gap-3 text-lg px-10 py-7 font-sans font-medium shadow-lg hover:shadow-[0_0_30px_rgba(27,94,59,0.3)] transition-all duration-300 hover:-translate-y-1"
            >
              <MessageCircle className="w-5 h-5" />
              Start Your Journey on WhatsApp
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
