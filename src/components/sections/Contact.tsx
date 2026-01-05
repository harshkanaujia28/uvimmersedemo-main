import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium uppercase tracking-wider text-sm mb-4">
            Find Us
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
            Visit Our Salon
          </h2>
          <div className="gold-line mb-6" />
          <p className="text-muted-foreground">
            Located in the heart of Mumbai, we're easy to find and always ready to welcome you
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-elegant h-[400px] lg:h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.654714887542!2d72.82989!3d19.05989!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9c8e8e8e8e8%3A0x8e8e8e8e8e8e8e8e!2sBandra%20West%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Luxe Studio Location"
            />
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Address Card */}
            <div className="bg-card rounded-xl p-6 border border-border card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    Our Address
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    123 Fashion Street, Linking Road<br />
                    Bandra West, Mumbai 400050<br />
                    Maharashtra, India
                  </p>
                  <a
                    href="https://maps.google.com/?q=Bandra+West+Mumbai"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm" className="gap-2 border-primary/30 hover:bg-primary/10">
                      <Navigation className="w-4 h-4" />
                      Get Directions
                    </Button>
                  </a>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-card rounded-xl p-6 border border-border card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    Phone & WhatsApp
                  </h3>
                  <p className="text-muted-foreground mb-1">
                    <a href="tel:+919876543210" className="hover:text-primary transition-colors">
                      +91 98765 43210
                    </a>
                  </p>
                  <p className="text-muted-foreground">
                    <a href="tel:+912226543210" className="hover:text-primary transition-colors">
                      +91 22 2654 3210
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-card rounded-xl p-6 border border-border card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    Email
                  </h3>
                  <p className="text-muted-foreground mb-1">
                    <a href="mailto:hello@luxestudio.in" className="hover:text-primary transition-colors">
                      hello@luxestudio.in
                    </a>
                  </p>
                  <p className="text-muted-foreground">
                    <a href="mailto:bookings@luxestudio.in" className="hover:text-primary transition-colors">
                      bookings@luxestudio.in
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-card rounded-xl p-6 border border-border card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                    Opening Hours
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Monday - Friday</span>
                      <span className="text-foreground font-medium">10:00 AM - 8:00 PM</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Saturday</span>
                      <span className="text-foreground font-medium">10:00 AM - 9:00 PM</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Sunday</span>
                      <span className="text-foreground font-medium">11:00 AM - 6:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
