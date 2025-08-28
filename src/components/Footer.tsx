// Footer Component
// Generated: 2025-08-28T11:14:16.968Z
// Template: footer-c001
// Context: layout
// Position: layout.footer.0

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
  ChefHat,
  Clock,
  Users,
  TrendingUp
} from "lucide-react"

export default function Footer() {
  const footerSections = [
    {
      title: "Platform",
      links: [
        { name: "Features", href: "#features" },
        { name: "Pricing", href: "#pricing" },
        { name: "Menu Management", href: "/menu-management" },
        { name: "Order Tracking", href: "/order-tracking" },
        { name: "Analytics", href: "/analytics" },
        { name: "Integrations", href: "/integrations" }
      ]
    },
    {
      title: "Solutions",
      links: [
        { name: "Quick Service", href: "/quick-service" },
        { name: "Fine Dining", href: "/fine-dining" },
        { name: "Food Trucks", href: "/food-trucks" },
        { name: "Cafes & Bakeries", href: "/cafes" },
        { name: "Multi-Location", href: "/multi-location" },
        { name: "Franchises", href: "/franchises" }
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "Help Center", href: "/help" },
        { name: "Restaurant Guide", href: "/guide" },
        { name: "Success Stories", href: "/success-stories" },
        { name: "Webinars", href: "/webinars" },
        { name: "Blog", href: "/blog" },
        { name: "API Docs", href: "/api-docs" }
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Careers", href: "/careers" },
        { name: "Press Kit", href: "/press" },
        { name: "Contact", href: "/contact" },
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" }
      ]
    }
  ]

  const socialLinks = [
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/restroflow" },
    { name: "Facebook", icon: Facebook, href: "https://facebook.com/restroflow" },
    { name: "Instagram", icon: Instagram, href: "https://instagram.com/restroflow" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/restroflow" },
    { name: "YouTube", icon: Youtube, href: "https://youtube.com/restroflow" }
  ]

  const stats = [
    { icon: Users, value: "10K+", label: "Restaurants" },
    { icon: Clock, value: "24/7", label: "Support" },
    { icon: TrendingUp, value: "99.9%", label: "Uptime" }
  ]

  return (
    <footer className="bg-secondary border-t border-primary/20">
      {/* Stats Section */}
      <div className="border-b border-primary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="space-y-3">
                  <div className="flex justify-center">
                    <div className="size-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <Icon className="size-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-accent">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="size-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <ChefHat className="size-5 text-background" />
                </div>
                <span className="font-bold text-xl text-accent">RestroFlow</span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Streamline your restaurant operations with our comprehensive SaaS platform. 
                From order management to analytics, we help restaurants thrive in the digital age.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">hello@restroflow.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">+1 (555) RESTRO-1</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">123 Food Tech Plaza, Suite 400</span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm text-accent">Restaurant Insights</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 text-sm border border-primary/20 rounded-md bg-background/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <Button size="sm" className="px-3 bg-primary hover:bg-primary/90 text-background">
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Get weekly tips and industry insights. No spam, unsubscribe anytime.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm text-accent">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary/10 bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© 2024 RestroFlow. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                Made with <Heart className="size-3 text-primary fill-current" /> for restaurants
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground mr-2">Follow us:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-background/20 hover:bg-primary/20 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border-primary/10">
            <Link href="/security" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Security
            </Link>
            <Link href="/compliance" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Compliance
            </Link>
            <Link href="/accessibility" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Accessibility
            </Link>
            <Link href="/status" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              System Status
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}