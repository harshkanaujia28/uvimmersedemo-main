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
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);

    const timer = setInterval(() => {
      const now = new Date();
      const diff = endDate.getTime() - now.getTime();

      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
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
    <section className="bg-secondary py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Offers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:w-auto">
            {offers.map((offer, index) => (
              <div
                key={index}
                className={`flex items-start gap-4 rounded-xl bg-gradient-to-r ${offer.color} px-5 py-4 backdrop-blur-sm border border-secondary-foreground/10`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/20">
                  <offer.icon className="h-5 w-5 text-primary" />
                </div>

                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-wide text-secondary-foreground/60">
                    {offer.title}
                  </p>
                  <p className="text-lg font-display font-semibold text-primary">
                    {offer.discount}
                  </p>
                  <p className="text-xs text-secondary-foreground/70">
                    {offer.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Countdown */}
          <div className="flex flex-col sm:flex-row items-center gap-4 rounded-xl border border-primary/20 bg-gradient-to-r from-primary/20 to-primary/5 px-5 py-4 backdrop-blur-sm w-full lg:w-auto">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs uppercase tracking-wide text-secondary-foreground/60 mb-1">
                  Offer Ends In
                </p>
                <div className="flex items-center gap-2">
                  {Object.entries(timeLeft).map(([unit, value]) => (
                    <div
                      key={unit}
                      className="rounded-lg bg-secondary-foreground/10 px-2.5 py-1.5 text-center"
                    >
                      <p className="text-base font-semibold text-secondary-foreground">
                        {String(value).padStart(2, "0")}
                      </p>
                      <p className="text-[10px] uppercase text-secondary-foreground/50">
                        {unit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <a href="#booking" className="w-full sm:w-auto">
              <Button size="sm" className="w-full sm:w-auto">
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
