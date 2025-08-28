// Features Component
// Generated: 2025-08-28T11:14:16.968Z
// Template: features-c001
// Context: Homepage
// Position: pages.0.sections.1

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Package, 
  ShoppingCart, 
  CreditCard, 
  Users, 
  BarChart3, 
  Clock,
  Smartphone,
  Shield,
  TrendingUp
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Package,
      title: "Smart Inventory Management",
      description: "Real-time stock tracking with automated reorder alerts and waste reduction analytics.",
      badge: "Inventory"
    },
    {
      icon: ShoppingCart,
      title: "Advanced Order Tracking",
      description: "Monitor orders from kitchen to table with real-time status updates and delivery coordination.",
      badge: "Orders"
    },
    {
      icon: CreditCard,
      title: "Integrated Point of Sale",
      description: "Complete POS system with payment processing, receipt management, and transaction reporting.",
      badge: "POS"
    },
    {
      icon: Users,
      title: "Staff Management",
      description: "Schedule shifts, track hours, manage payroll, and monitor staff performance metrics.",
      badge: "Staff"
    },
    {
      icon: BarChart3,
      title: "Business Analytics",
      description: "Comprehensive reporting on sales, costs, profit margins, and customer behavior patterns.",
      badge: "Analytics"
    },
    {
      icon: Clock,
      title: "Table Management",
      description: "Optimize seating arrangements, reduce wait times, and improve customer experience.",
      badge: "Operations"
    },
    {
      icon: Smartphone,
      title: "Mobile Operations",
      description: "Manage your restaurant from anywhere with our mobile-optimized management interface.",
      badge: "Mobile"
    },
    {
      icon: Shield,
      title: "Food Safety Compliance",
      description: "Automated temperature logging, expiration tracking, and health department reporting.",
      badge: "Compliance"
    },
    {
      icon: TrendingUp,
      title: "Revenue Optimization",
      description: "Menu engineering insights, pricing recommendations, and profit margin analysis.",
      badge: "Growth"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Restaurant Management Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Everything Your Restaurant Needs to
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Thrive & Scale
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Comprehensive restaurant management tools designed specifically for hospitality professionals 
            who demand efficiency, accuracy, and growth.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to streamline your restaurant operations?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Schedule Demo
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              View Pricing Plans
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}