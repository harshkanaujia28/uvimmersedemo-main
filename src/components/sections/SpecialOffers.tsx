import { useState, useEffect } from "react";
import { Sparkles, Gift, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const SpecialOffers = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Set offer end date to 7 days from now
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);

    const timer = setInterval(() => {
      const now = new Date();
      const difference = endDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const offers = [
    {
      title: "First Visit Special",
      discount: "20% OFF",
      description: "New clients get 20% off on their first service",
      icon: Sparkles,
      color: "from-primary/20 to-primary/5",
    },
    {
      title: "Bridal Package",
      discount: "₹15,000",
      description: "Complete bridal makeup & hair styling package",
      icon: Gift,
      color: "from-rose-500/20 to-rose-500/5",
    },
  ];

  return (
    <section className="py-6 bg-secondary">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Offers */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            {offers.map((offer, index) => (
              <div
                key={index}
                className={`flex items-center gap-4 px-6 py-4 rounded-xl bg-gradient-to-r ${offer.color} backdrop-blur-sm border border-secondary-foreground/10 w-full sm:w-auto`}
              >
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <offer.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-secondary-foreground/60 uppercase tracking-wider">
                    {offer.title}
                  </p>
                  <p className="text-xl font-display font-semibold text-primary">
                    {offer.discount}
                  </p>
                  <p className="text-xs text-secondary-foreground/70">
                    {offer.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Countdown Timer */}
          <div className="flex items-center gap-4 bg-gradient-to-r from-primary/20 to-primary/5 backdrop-blur-sm px-6 py-4 rounded-xl border border-primary/20">
            <Clock className="w-6 h-6 text-primary" />
            <div className="text-center">
              <p className="text-xs text-secondary-foreground/60 uppercase tracking-wider mb-2">
                Offer Ends In
              </p>
              <div className="flex items-center gap-2">
                {Object.entries(timeLeft).map(([unit, value], index) => (
                  <div key={unit} className="flex items-center gap-2">
                    <div className="bg-secondary-foreground/10 rounded-lg px-3 py-2">
                      <span className="text-lg font-semibold text-secondary-foreground">
                        {String(value).padStart(2, "0")}
                      </span>
                      <p className="text-[10px] text-secondary-foreground/50 uppercase">
                        {unit}
                      </p>
                    </div>
                    {index < 3 && (
                      <span className="text-primary font-bold">:</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <a href="#booking">
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 ml-4">
                Claim Now
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
