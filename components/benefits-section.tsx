"use client"

import { MessageCircle, FileText, TrendingUp, Clock } from "lucide-react"
import { ScrollReveal } from "./scroll-reveal"

export function BenefitsSection() {
  const benefits = [
    {
      icon: MessageCircle,
      title: "Clear Guidance, No Pressure",
      description: "Patient, transparent communication at every step of your journey",
    },
    {
      icon: FileText,
      title: "Fully Explained Buying Process",
      description: "Comprehensive guidance tailored for international clients",
    },
    {
      icon: TrendingUp,
      title: "Detailed ROI Breakdowns",
      description: "5–10 year investment outlook with transparent projections",
    },
    {
      icon: Clock,
      title: "Instant WhatsApp Support",
      description: "Quick responses for time-sensitive decisions",
    },
  ]

  return (
    <section className="py-28 bg-background">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-sans text-sm uppercase tracking-widest mb-4">Dedicated Support</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4">
              Why US Buyers Trust Me
            </h2>
            <p className="text-muted-foreground font-sans max-w-xl mx-auto">
              Premium service designed for international investors
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="luxury-card bg-card p-8 rounded-xl border border-border/50 hover:border-primary/30 group h-full">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-medium text-foreground mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground font-sans text-sm leading-relaxed">{benefit.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
