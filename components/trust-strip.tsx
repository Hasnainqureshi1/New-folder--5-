"use client"

import { Shield, MapPin, Globe, Award } from "lucide-react"

export function TrustStrip() {
  const badges = [
    { text: "RERA Certified Agent", icon: Shield },
    { text: "Texas Investors", icon: MapPin },
    { text: "California Investors", icon: MapPin },
    { text: "Florida Investors", icon: MapPin },
    { text: "Global Buyers Welcome", icon: Globe },
    { text: "Premium Developer Access", icon: Award },
  ]

  return (
    <section className="bg-foreground py-5 border-y border-border/50 shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {badges.map((badge, index) => (
            <div key={index} className="flex items-center gap-2 group">
              <badge.icon className="w-4 h-4 text-primary transition-transform group-hover:scale-110" />
              <span className="text-xs font-sans text-background/80 tracking-widest uppercase">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
