"use client"

import { Quote } from "lucide-react"
import { ScrollReveal } from "./scroll-reveal"

export function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "Virginia made our Dubai investment journey so smooth. Her teaching background really shows in how clearly she explains everything.",
      author: "Michael R.",
      location: "Texas, USA",
      investment: "Palm Jumeirah Villa",
    },
    {
      quote:
        "Finally, an agent who doesn't pressure you. She took the time to understand our needs and found the perfect property.",
      author: "Sarah & James L.",
      location: "California, USA",
      investment: "Downtown Dubai Apartment",
    },
    {
      quote:
        "The ROI projections were accurate and the process was exactly as Virginia described. Highly recommend for first-time UAE investors.",
      author: "David K.",
      location: "Florida, USA",
      investment: "Dubai Marina Investment",
    },
  ]

  return (
    <section className="py-28 bg-background">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary font-sans text-sm uppercase tracking-widest mb-4">Client Stories</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4">What Clients Say</h2>
            <p className="text-muted-foreground font-sans">Trusted by investors across the United States</p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={index} delay={index * 150} direction={index % 2 === 0 ? "left" : "right"}>
              <div className="luxury-card bg-card p-10 rounded-2xl border border-border/50 h-full flex flex-col">
                <Quote className="w-12 h-12 text-primary/20 mb-6" />
                <p className="text-foreground leading-relaxed mb-8 font-sans text-lg flex-grow">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-border pt-6">
                  <p className="font-medium text-foreground text-lg">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground font-sans">{testimonial.location}</p>
                  <p className="text-sm text-primary font-sans mt-1 font-medium">{testimonial.investment}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
