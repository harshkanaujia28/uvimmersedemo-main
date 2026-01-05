import { Award, Sparkles, Shield, Users, Star } from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Award,
      title: "Certified Professionals",
      description: "All our stylists are certified with 5+ years of experience in premium salons",
    },
    {
      icon: Sparkles,
      title: "Premium Products",
      description: "We use only imported, professional-grade products from leading global brands",
    },
    {
      icon: Shield,
      title: "Hygienic Environment",
      description: "Sterilized tools, single-use items, and sanitized workspace for your safety",
    },
    {
      icon: Users,
      title: "Personal Consultation",
      description: "Every service begins with a detailed consultation to understand your needs",
    },
    {
      icon: Star,
      title: "4.9★ Google Rating",
      description: "Trusted by 500+ happy clients with excellent reviews and recommendations",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <p className="text-primary font-medium uppercase tracking-wider text-sm mb-4">
              Why Choose Us
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-secondary-foreground mb-6 leading-tight">
              Experience the{" "}
              <span className="text-primary">Luxe Difference</span>
            </h2>
            <p className="text-secondary-foreground/70 text-lg mb-10">
              At Luxe Studio, we believe beauty is an experience. From the moment you walk in, 
              you'll feel the difference in our service, ambiance, and attention to detail.
            </p>

            {/* Features List */}
            <div className="space-y-6">
              {reasons.map((reason, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-secondary-foreground/5 hover:bg-secondary-foreground/10 transition-colors duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <reason.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-secondary-foreground mb-1">
                      {reason.title}
                    </h3>
                    <p className="text-secondary-foreground/60 text-sm">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop"
                    alt="Salon interior"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=600&auto=format&fit=crop"
                    alt="Hair styling"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=600&auto=format&fit=crop"
                    alt="Hair treatment"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600&auto=format&fit=crop"
                    alt="Facial treatment"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground rounded-2xl p-6 shadow-gold">
              <div className="text-center">
                <p className="text-4xl font-display font-bold">500+</p>
                <p className="text-sm opacity-80">Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
