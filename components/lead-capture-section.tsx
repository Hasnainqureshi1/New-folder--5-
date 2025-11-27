"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MessageCircle, Send, ArrowRight } from "lucide-react"
import { ScrollReveal } from "./scroll-reveal"

export function LeadCaptureSection() {
  const [formData, setFormData] = useState({
    name: "",
    country: "",
    budget: "",
    buyerType: "",
    whatsapp: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log(formData)
  }

  return (
    <section className="py-28 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          <ScrollReveal direction="left">
            <div className="bg-accent text-accent-foreground p-12 rounded-2xl shadow-xl relative overflow-hidden h-full flex flex-col">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

              <div className="relative z-10 flex-grow">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-8">
                  <MessageCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl md:text-3xl font-medium mb-6">Quick Connect via WhatsApp</h3>
                <p className="mb-8 opacity-90 font-sans leading-relaxed text-lg">
                  Message me directly for availability, floorplans & ROI information. I typically respond within 2
                  hours.
                </p>
              </div>

              <div className="relative z-10">
                <Button
                  size="lg"
                  className="bg-background text-accent hover:bg-background/90 gap-2 font-sans w-full sm:w-auto shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <MessageCircle className="w-5 h-5" />
                  Open WhatsApp Chat
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <p className="mt-6 text-sm opacity-75 font-sans">
                  Pre-filled message: "Hi Virginia, I'm interested in Dubai/Abu Dhabi properties..."
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100}>
            <div className="bg-card p-12 rounded-2xl border-2 border-primary/20 shadow-xl relative">
              {/* Gold accent corner */}
              <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                <div className="absolute top-0 right-0 w-28 h-28 bg-primary/10 rotate-45 translate-x-14 -translate-y-14" />
              </div>

              <h3 className="text-2xl md:text-3xl font-medium text-foreground mb-8">Request Property Information</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-sans text-sm">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="font-sans py-6 bg-secondary/50 border-border/50 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country" className="font-sans text-sm">
                    Country
                  </Label>
                  <Input
                    id="country"
                    placeholder="Where are you based?"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="font-sans py-6 bg-secondary/50 border-border/50 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget" className="font-sans text-sm">
                    Budget Range
                  </Label>
                  <Input
                    id="budget"
                    placeholder="e.g. $500K - $1M"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="font-sans py-6 bg-secondary/50 border-border/50 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="font-sans text-sm">I am a...</Label>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, buyerType: "investor" })}
                      className={`flex-1 py-4 px-4 rounded-xl border text-sm font-sans transition-all duration-300 ${
                        formData.buyerType === "investor"
                          ? "bg-foreground text-background border-foreground shadow-md"
                          : "border-border/50 hover:border-primary bg-secondary/30"
                      }`}
                    >
                      Investor
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, buyerType: "enduser" })}
                      className={`flex-1 py-4 px-4 rounded-xl border text-sm font-sans transition-all duration-300 ${
                        formData.buyerType === "enduser"
                          ? "bg-foreground text-background border-foreground shadow-md"
                          : "border-border/50 hover:border-primary bg-secondary/30"
                      }`}
                    >
                      End User
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="whatsapp" className="font-sans text-sm">
                    WhatsApp Number
                  </Label>
                  <Input
                    id="whatsapp"
                    placeholder="+1 234 567 8900"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className="font-sans py-6 bg-secondary/50 border-border/50 focus:border-primary"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full gap-2 font-sans bg-foreground hover:bg-foreground/90 text-background py-6 shadow-lg hover:shadow-xl transition-all duration-300"
                  size="lg"
                >
                  <Send className="w-4 h-4" />
                  Submit Request
                </Button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
