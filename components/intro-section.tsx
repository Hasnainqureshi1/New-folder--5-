"use client"

import { ScrollReveal } from "./scroll-reveal"
import { BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"

export function IntroSection() {
  return (
    <section className="py-28 bg-secondary/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <ScrollReveal>
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-8 relative">
              <BookOpen className="w-10 h-10 text-primary" />
              <div
                className="absolute inset-0 rounded-full bg-primary/5 animate-ping"
                style={{ animationDuration: "3s" }}
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-foreground leading-tight">
              Real Estate Guidance with the
              <span className="block italic text-primary mt-2 font-normal">Heart of a Teacher</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-6 text-lg md:text-xl text-muted-foreground font-sans leading-relaxed max-w-3xl mx-auto">
              <p>I spent 14 years teaching — helping people learn, feel confident, and make the right decisions.</p>
              <p>
                Today, I guide real estate buyers the same way: with clarity, honesty, and a calm approach to navigating
                Dubai & Abu Dhabi.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="pt-8">
              <Button
                variant="outline"
                size="lg"
                className="bg-card border-primary/30 hover:bg-primary/5 hover:border-primary text-foreground gap-3 px-8 py-6 font-sans text-base rounded-full transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
              >
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Where Warmth Meets Luxury
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
