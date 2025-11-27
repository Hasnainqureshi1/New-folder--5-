"use client"

import { Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollReveal } from "./scroll-reveal"

export function InstagramSection() {
  const posts = [
    "/luxury-dubai-property-interior-design-elegant-livi.jpg",
    "/dubai-skyline-sunset-golden-hour-real-estate.jpg",
    "/palm-jumeirah-villa-pool-luxury-lifestyle.jpg",
    "/abu-dhabi-waterfront-property-modern-architecture.jpg",
    "/dubai-marina-penthouse-terrace-view.jpg",
    "/luxury-apartment-bedroom-dubai-interior.jpg",
  ]

  return (
    <section className="py-28 bg-background">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-3 mb-4">
              <Instagram className="w-6 h-6 text-foreground" />
              <span className="font-sans text-muted-foreground">@virginiagwendolyn.co</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-foreground">Follow My Journey</h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-14">
          {posts.map((post, index) => (
            <ScrollReveal key={index} delay={index * 50}>
              <div className="aspect-square rounded-xl overflow-hidden group cursor-pointer relative">
                <img
                  src={post || "/placeholder.svg"}
                  alt={`Instagram post ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300 flex items-center justify-center">
                  <Instagram className="w-8 h-8 text-background opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={300}>
          <div className="text-center">
            <Button
              variant="outline"
              size="lg"
              className="gap-2 font-sans bg-transparent border-foreground/20 hover:bg-foreground hover:text-background px-8 py-6 transition-all duration-300"
            >
              <Instagram className="w-5 h-5" />
              Follow on Instagram
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
