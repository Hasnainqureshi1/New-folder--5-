import { Instagram, MessageCircle, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-14">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-medium mb-4">Virginia Gwendolyn</h3>
            <p className="text-background/70 font-sans leading-relaxed max-w-md mb-6">
              Dubai & Abu Dhabi Luxury Real Estate Specialist. Helping US & Global Buyers invest safely with clarity and
              confidence.
            </p>
            {/* Gold accent line */}
            <div className="w-20 h-0.5 bg-primary" />
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4 font-sans text-sm">
              <li>
                <a href="#" className="text-background/70 hover:text-primary transition-colors">
                  Featured Properties
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-primary transition-colors">
                  Dubai Areas
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-primary transition-colors">
                  Abu Dhabi Areas
                </a>
              </li>
              <li>
                <a href="#" className="text-background/70 hover:text-primary transition-colors">
                  ROI Calculator
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium mb-6 text-lg">Connect</h4>
            <ul className="space-y-4 font-sans text-sm">
              <li>
                <a
                  href="#"
                  className="text-background/70 hover:text-primary transition-colors flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-full bg-background/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-background/70 hover:text-primary transition-colors flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-full bg-background/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Instagram className="w-4 h-4" />
                  </div>
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-background/70 hover:text-primary transition-colors flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-full bg-background/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  Email
                </a>
              </li>
              <li>
                <span className="text-background/70 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-background/10 flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  Dubai, UAE
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/50 font-sans">© 2025 Virginia Gwendolyn. All rights reserved.</p>
          <div className="flex gap-8 text-sm font-sans">
            <a href="#" className="text-background/50 hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-background/50 hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
