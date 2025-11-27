"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { ScrollReveal } from "./scroll-reveal"

export function AreasSection() {
  const [activeTab, setActiveTab] = useState<"dubai" | "abudhabi">("dubai")

  const areas = {
    dubai: [
      {
        name: "Palm Jumeirah",
        image: "/palm-jumeirah-luxury-villas-aerial-view-dubai.jpg",
        description: "Exclusive island living",
      },
      {
        name: "Dubai Marina",
        image: "/dubai-marina-waterfront-luxury-apartments-night.jpg",
        description: "Waterfront elegance and vibrant lifestyle",
      },
      {
        name: "Downtown Dubai",
        image: "/downtown-dubai-burj-khalifa-luxury-skyline.jpg",
        description: "Iconic living at the heart of Dubai",
      },
    ],
    abudhabi: [
      {
        name: "Yas Island",
        image: "/yas-island-abu-dhabi-waterfront-luxury.jpg",
        description: "Entertainment and leisure hub",
      },
      {
        name: "Saadiyat Island",
        image: "/saadiyat-island-cultural-district-luxury-beach.jpg",
        description: "Cultural district premium living",
      },
      {
        name: "Reem Island",
        image: "/reem-island-abu-dhabi-modern-residences-waterfront.jpg",
        description: "Modern urban island lifestyle",
      },
    ],
  }

  return (
    <section className="py-28 bg-secondary/30">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-primary font-sans text-sm uppercase tracking-widest mb-4">Premium Locations</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4">Featured Areas</h2>
            <p className="text-muted-foreground font-sans max-w-2xl mx-auto">
              Explore exclusive locations in Dubai and Abu Dhabi
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="flex justify-center gap-3 mb-14">
            <button
              onClick={() => setActiveTab("dubai")}
              className={`px-10 py-4 rounded-full font-sans text-sm tracking-wide transition-all duration-300 ${
                activeTab === "dubai"
                  ? "bg-foreground text-background shadow-lg"
                  : "bg-card text-foreground hover:bg-muted border border-border"
              }`}
            >
              Dubai
            </button>
            <button
              onClick={() => setActiveTab("abudhabi")}
              className={`px-10 py-4 rounded-full font-sans text-sm tracking-wide transition-all duration-300 ${
                activeTab === "abudhabi"
                  ? "bg-foreground text-background shadow-lg"
                  : "bg-card text-foreground hover:bg-muted border border-border"
              }`}
            >
              Abu Dhabi
            </button>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas[activeTab].map((area, index) => (
            <ScrollReveal key={`${activeTab}-${index}`} delay={index * 100}>
              <div className="tilt-card group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer shadow-lg">
                <img
                  src={area.image || "/placeholder.svg"}
                  alt={area.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
                {/* Gold accent line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-2xl font-medium text-background mb-2">{area.name}</h3>
                  <p className="text-background/80 text-sm font-sans mb-5">{area.description}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-background/10 backdrop-blur-sm border-background/30 text-background hover:bg-background/20 gap-2 font-sans group-hover:border-primary group-hover:text-primary transition-colors"
                  >
                    Explore Properties
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
