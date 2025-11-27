"use client"

import { ScrollReveal } from "./scroll-reveal"

export function DeveloperLogos() {
  const developers = [{ name: "Emaar" }, { name: "Aldar" }, { name: "Sobha" }, { name: "Nakheel" }, { name: "Damac" }]

  return (
    <section className="py-12 bg-card border-y border-border/50">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <p className="text-center text-sm font-sans text-muted-foreground uppercase tracking-widest mb-8">
            Worked With Projects From
          </p>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
            {developers.map((dev, index) => (
              <div
                key={index}
                className="text-2xl md:text-3xl font-serif font-medium text-muted-foreground/50 hover:text-muted-foreground transition-colors duration-300 cursor-default"
              >
                {dev.name}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
