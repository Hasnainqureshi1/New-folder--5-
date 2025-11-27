"use client"

import { ScrollReveal } from "./scroll-reveal"
import { Landmark, TrendingUp, Zap, ShieldCheck } from "lucide-react"

export function WhyUaeSection() {
  const reasons = [
    {
      icon: Landmark,
      title: "Zero Property Tax",
      description: "No annual property taxes, capital gains tax, or rental income tax for investors",
    },
    {
      icon: TrendingUp,
      title: "High ROI Compared to US",
      description: "Rental yields of 6-10% annually, outperforming most US markets significantly",
    },
    {
      icon: Zap,
      title: "Fast Process, Easy for Foreigners",
      description: "100% foreign ownership allowed with streamlined purchase procedures",
    },
    {
      icon: ShieldCheck,
      title: "Safe, Stable, Family-Friendly",
      description: "World-class infrastructure, low crime rates, and excellent quality of life",
    },
  ]

  return (
    <section className="py-24 bg-secondary/50">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-sans text-sm uppercase tracking-widest mb-4">Smart Investment</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4">
              Why UAE Attracts US Buyers
            </h2>
            <p className="text-muted-foreground font-sans max-w-xl mx-auto">
              Discover why savvy investors from Texas, California, and Florida are choosing Dubai
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="luxury-card bg-card p-8 rounded-xl border border-border/50 hover:border-primary/30 group h-full text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 mx-auto group-hover:bg-primary/20 transition-colors">
                  <reason.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif font-medium text-foreground mb-3">{reason.title}</h3>
                <p className="text-muted-foreground font-sans text-sm leading-relaxed">{reason.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
