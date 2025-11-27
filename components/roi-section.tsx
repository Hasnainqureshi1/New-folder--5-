"use client"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle, TrendingUp } from "lucide-react"
import { ScrollReveal } from "./scroll-reveal"

function AnimatedCounter({ value, suffix = "" }: { value: string; suffix?: string }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  // Extract numeric part
  const numericMatch = value.match(/\d+/)
  const targetNumber = numericMatch ? Number.parseInt(numericMatch[0]) : 0

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const steps = 60
    const increment = targetNumber / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= targetNumber) {
        setCount(targetNumber)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isVisible, targetNumber])

  // Format the display value
  const displayValue = value.includes("-")
    ? `${count}-${value.split("-")[1]}`
    : value.includes("x")
      ? `${count}-${value.split("-")[1]?.replace("x", "")}x`
      : `${count}${suffix}`

  return <span ref={ref}>{isVisible ? displayValue : value}</span>
}

export function RoiSection() {
  const stats = [
    { label: "Dubai ROI", value: "8-12%", sublabel: "Annual rental yield" },
    { label: "Abu Dhabi ROI", value: "7-10%", sublabel: "Annual rental yield" },
    { label: "vs US Markets", value: "2-3x", sublabel: "Higher returns" },
  ]

  return (
    <section className="py-28 bg-foreground text-background relative overflow-hidden">
      {/* Subtle gold accent lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-background/10 px-5 py-2.5 rounded-full mb-6 border border-background/10">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span className="text-sm font-sans tracking-wide">Investment Insights</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium mb-4">
                2026 ROI Insights for Global Investors
              </h2>
              <p className="text-background/70 font-sans max-w-2xl mx-auto">
                Compare UAE investment returns with traditional US markets
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6 mb-14">
            {stats.map((stat, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="text-center p-10 border border-background/20 rounded-2xl bg-background/5 backdrop-blur-sm hover:bg-background/10 hover:border-primary/50 transition-all duration-300 group">
                  <p className="text-5xl md:text-6xl font-medium mb-3 text-primary">
                    <AnimatedCounter value={stat.value} />
                  </p>
                  <p className="text-xl font-medium mb-2">{stat.label}</p>
                  <p className="text-sm text-background/60 font-sans">{stat.sublabel}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={300}>
            <div className="text-center">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2 text-lg px-10 py-7 font-sans shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                Request Full ROI Sheet on WhatsApp
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
