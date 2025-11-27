"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle, Building2, Shield, Star, Smartphone, Globe } from "lucide-react"

export function HeroSection() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover animate-slow-zoom">
        <source src="https://videos.pexels.com/video-files/3130284/3130284-uhd_2560_1440_30fps.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-r from-[#F7F4EF]/98 via-[#F7F4EF]/92 to-[#F7F4EF]/75" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#F7F4EF]/60" />

      <div className="absolute top-20 right-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl opacity-60" />
      <div className="absolute top-40 right-1/3 w-32 h-32 bg-white/30 rounded-full blur-2xl opacity-40" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/40 rounded-full animate-float"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute top-1/3 left-1/2 w-1.5 h-1.5 bg-primary/30 rounded-full animate-float"
          style={{ animationDelay: "0.5s" }}
        />
        <div
          className="absolute top-1/2 left-1/3 w-1 h-1 bg-primary/50 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-2/3 right-1/4 w-2 h-2 bg-primary/25 rounded-full animate-float"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute bottom-1/4 left-1/5 w-1.5 h-1.5 bg-primary/35 rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/5 right-1/3 w-1 h-1 bg-white/50 rounded-full animate-float"
          style={{ animationDelay: "0.8s" }}
        />
      </div>

      {/* Gold shimmer top line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-shimmer" />

      <div className="container mx-auto px-6 lg:px-12 py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-10">
            <div className="space-y-6">
              <h1
                className={`font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium leading-[1.1] text-foreground transition-all duration-1000 ease-out ${
                  loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <span className="text-balance block">Dubai & Abu Dhabi</span>
                <span className="text-balance block">Luxury Real Estate</span>
              </h1>

              <p
                className={`font-serif text-2xl md:text-3xl lg:text-4xl text-primary italic font-normal transition-all duration-1000 delay-200 ease-out ${
                  loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                — Guided With Warmth, Clarity & Confidence
              </p>

              <p
                className={`text-lg md:text-xl text-muted-foreground font-sans leading-relaxed max-w-lg transition-all duration-1000 delay-300 ease-out ${
                  loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                Helping US & Global Investors Navigate the UAE Market With Transparency & Ease
              </p>
            </div>

            <div
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-500 ease-out ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground gap-3 text-lg px-8 py-7 font-sans font-medium shadow-lg hover:shadow-[0_0_30px_rgba(27,94,59,0.3)] transition-all duration-300 hover:-translate-y-1"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Me
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary gap-3 text-lg px-8 py-7 font-sans font-medium bg-card/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(187,162,106,0.2)]"
              >
                <Building2 className="w-5 h-5" />
                View Available Projects
              </Button>
            </div>

            <div
              className={`grid grid-cols-2 md:flex md:flex-wrap gap-6 pt-2 transition-all duration-1000 delay-700 ease-out ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center gap-3 group">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border border-primary/20 group-hover:border-primary/40 transition-colors">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <span className="block text-sm font-medium text-foreground">Licensed RERA Agent</span>
                  <span className="text-xs text-muted-foreground">Verified & Certified</span>
                </div>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border border-primary/20 group-hover:border-primary/40 transition-colors">
                  <Star className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <span className="block text-sm font-medium text-foreground">5-Star Satisfaction</span>
                  <span className="text-xs text-muted-foreground">Client Reviews</span>
                </div>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border border-primary/20 group-hover:border-primary/40 transition-colors">
                  <Smartphone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <span className="block text-sm font-medium text-foreground">Instant WhatsApp</span>
                  <span className="text-xs text-muted-foreground">Quick Response</span>
                </div>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border border-primary/20 group-hover:border-primary/40 transition-colors">
                  <Globe className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <span className="block text-sm font-medium text-foreground">International Specialist</span>
                  <span className="text-xs text-muted-foreground">US & Global Investors</span>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`relative hidden lg:block transition-all duration-1000 delay-500 ease-out ${
              loaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"
            }`}
          >
            {/* Gold decorative frame accent */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-primary/30 rounded-3xl animate-glow-pulse" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 border-2 border-primary/20 rounded-2xl" />

            {/* Main portrait container - reduced height */}
            <div className="relative aspect-[4/5] max-h-[480px] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-primary/20">
              <img
                src="/professional-woman-luxury-real-estate-agent-elegan.jpg"
                alt="Virginia Gwendolyn - Luxury Real Estate Specialist"
                className="w-full h-full object-cover object-top"
              />
              {/* Soft vignette overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1C1A]/30 via-transparent to-transparent" />
              {/* Light gold overlay for luxury feel */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
            </div>

            <div className="absolute -bottom-3 -left-6 bg-card p-4 rounded-2xl shadow-[0_25px_50px_-12px_rgba(30,28,26,0.25)] border border-primary/10 animate-float backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center">
                  <Star className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xl font-serif font-medium text-foreground">100+</p>
                  <p className="text-xs text-muted-foreground font-sans">Happy Clients</p>
                </div>
              </div>
            </div>

            {/* Subtle accent glow behind portrait */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/10 blur-3xl rounded-full -z-10" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
