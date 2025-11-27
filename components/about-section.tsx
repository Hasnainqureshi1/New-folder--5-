"use client"

import { CheckCircle } from "lucide-react"
import { ScrollReveal } from "./scroll-reveal"

export function AboutSection() {
  const highlights = [
    "14 years teaching experience",
    "Trusted by families relocating",
    "Specialised in first-time international investors",
    "Transparent, calm, no-pressure style",
    "Deep knowledge of Dubai & Abu Dhabi communities",
  ]

  return (
    <section className="py-28 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center max-w-6xl mx-auto">
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border">
                <img src="/professional-woman-real-estate-consultant-warm-app.jpg" alt="Virginia Gwendolyn" className="w-full h-full object-cover" />
              </div>
              {/* Gold accent name card */}
              <div className="absolute -bottom-6 -right-6 bg-primary p-8 rounded-xl shadow-xl hidden md:block">
                <p className="text-3xl font-medium text-primary-foreground">Virginia</p>
                <p className="text-primary-foreground/80 font-sans italic">Gwendolyn</p>
              </div>
              {/* Decorative frame */}
              <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-primary/20 rounded-2xl hidden md:block" />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={200}>
            <div className="space-y-8">
              <div>
                <p className="text-primary font-sans text-sm uppercase tracking-widest mb-4">About Virginia</p>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-6">
                  The Luxury + Educator Blend
                </h2>
                <p className="text-muted-foreground font-sans leading-relaxed text-lg">
                  With 14 years of teaching experience, I bring a unique approach to real estate. My background in
                  education means I prioritize clarity, patience, and ensuring you truly understand every aspect of your
                  investment.
                </p>
              </div>

              <div className="space-y-4">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center gap-4 group">
                    <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <CheckCircle className="w-4 h-4 text-accent" />
                    </div>
                    <span className="text-foreground font-sans">{highlight}</span>
                  </div>
                ))}
              </div>

              <div className="pt-8 border-t border-border">
                <p className="text-xl italic text-muted-foreground mb-2">"Warmly,"</p>
                <p className="text-3xl font-medium text-primary">Virginia Gwendolyn</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
