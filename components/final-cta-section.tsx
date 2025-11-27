"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, Calendar } from "lucide-react"
import { ScrollReveal } from "./scroll-reveal"

export function FinalCtaSection() {
  return (
    <section className="py-28 bg-muted relative overflow-hidden">
      {/* Decorative gold lines */}
      <div className="absolute top-1/2 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute top-1/2 right-0 w-1/3 h-px bg-gradient-to-l from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-6 leading-tight">
              Ready to Explore Dubai or Abu Dhabi Properties?
            </h2>
            <p className="text-lg text-muted-foreground font-sans mb-12 max-w-xl mx-auto">
              Let's start your journey to UAE real estate investment with confidence and clarity.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2 text-lg px-10 py-7 font-sans shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Me
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-foreground text-foreground hover:bg-foreground hover:text-background gap-2 text-lg px-10 py-7 font-sans bg-transparent transition-all duration-300 hover:-translate-y-0.5"
              >
                <Calendar className="w-5 h-5" />
                Book a 10-Minute Call
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
