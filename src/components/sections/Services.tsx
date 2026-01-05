import { Scissors, Sparkles, Heart, Crown, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: Scissors,
      title: "Haircut & Styling",
      description: "Expert cuts & modern styling for all hair types",
      startingPrice: "₹500",
      features: ["Men's Haircut", "Women's Haircut", "Kids Haircut", "Blow Dry & Styling"],
    },
    {
      icon: Sparkles,
      title: "Hair Spa & Treatments",
      description: "Revitalize your hair with premium spa treatments",
      startingPrice: "₹1,200",
      features: ["Deep Conditioning", "Keratin Treatment", "Hair Botox", "Scalp Treatment"],
    },
    {
      icon: Heart,
      title: "Skin & Facial",
      description: "Rejuvenating facials for glowing, healthy skin",
      startingPrice: "₹1,500",
      features: ["Classic Facial", "Gold Facial", "Anti-Aging", "Acne Treatment"],
    },
    {
      icon: Crown,
      title: "Bridal Services",
      description: "Complete bridal makeup & styling packages",
      startingPrice: "₹8,000",
      features: ["Bridal Makeup", "Engagement Look", "Pre-Wedding", "Party Makeup"],
    },
    {
      icon: Palette,
      title: "Hair Color & Highlights",
      description: "Transform your look with vibrant colors",
      startingPrice: "₹2,500",
      features: ["Global Color", "Highlights", "Balayage", "Ombre"],
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium uppercase tracking-wider text-sm mb-4">
            What We Offer
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
            Premium Beauty Services
          </h2>
          <div className="gold-line mb-6" />
          <p className="text-muted-foreground">
            Experience the finest beauty services with our expert stylists using premium imported products
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-500 card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <service.icon className="w-8 h-8 text-primary" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Price & CTA */}
              <div className="flex items-center justify-between pt-6 border-t border-border">
                <div>
                  <p className="text-xs text-muted-foreground">Starting from</p>
                  <p className="text-2xl font-display font-semibold text-primary">
                    {service.startingPrice}
                  </p>
                </div>
                <a href="#booking">
                  <Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                    Book Now
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <a href="#pricing">
            <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              View Full Price List
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
