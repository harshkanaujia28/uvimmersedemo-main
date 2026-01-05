import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const PriceList = () => {
  const [activeCategory, setActiveCategory] = useState("hair");

  const categories = [
    { id: "hair", name: "Hair" },
    { id: "skin", name: "Skin & Facial" },
    { id: "bridal", name: "Bridal" },
    { id: "packages", name: "Packages" },
  ];

  const priceData: Record<string, Array<{ name: string; price: string; duration?: string }>> = {
    hair: [
      { name: "Men's Haircut", price: "₹500", duration: "30 min" },
      { name: "Women's Haircut", price: "₹800", duration: "45 min" },
      { name: "Kids Haircut", price: "₹300", duration: "20 min" },
      { name: "Blow Dry & Styling", price: "₹600", duration: "40 min" },
      { name: "Hair Spa (Basic)", price: "₹1,200", duration: "60 min" },
      { name: "Hair Spa (Premium)", price: "₹2,000", duration: "90 min" },
      { name: "Keratin Treatment", price: "₹5,000", duration: "3 hrs" },
      { name: "Hair Botox", price: "₹4,500", duration: "2.5 hrs" },
      { name: "Global Hair Color", price: "₹2,500", duration: "2 hrs" },
      { name: "Highlights", price: "₹3,000", duration: "2.5 hrs" },
      { name: "Balayage", price: "₹4,000", duration: "3 hrs" },
      { name: "Ombre", price: "₹3,500", duration: "2.5 hrs" },
    ],
    skin: [
      { name: "Classic Facial", price: "₹1,500", duration: "45 min" },
      { name: "Gold Facial", price: "₹2,500", duration: "60 min" },
      { name: "Diamond Facial", price: "₹3,000", duration: "75 min" },
      { name: "Anti-Aging Facial", price: "₹3,500", duration: "90 min" },
      { name: "Acne Treatment", price: "₹2,000", duration: "60 min" },
      { name: "Skin Brightening", price: "₹2,800", duration: "75 min" },
      { name: "Deep Cleansing", price: "₹1,800", duration: "50 min" },
      { name: "Hydra Facial", price: "₹4,000", duration: "90 min" },
    ],
    bridal: [
      { name: "Bridal Makeup (HD)", price: "₹15,000", duration: "3 hrs" },
      { name: "Bridal Makeup (Airbrush)", price: "₹20,000", duration: "3.5 hrs" },
      { name: "Engagement Makeup", price: "₹8,000", duration: "2 hrs" },
      { name: "Reception Makeup", price: "₹10,000", duration: "2.5 hrs" },
      { name: "Pre-Wedding Shoot", price: "₹6,000", duration: "2 hrs" },
      { name: "Mehendi Look", price: "₹5,000", duration: "1.5 hrs" },
      { name: "Saree Draping", price: "₹1,500", duration: "30 min" },
      { name: "Hair Styling (Bridal)", price: "₹3,000", duration: "1 hr" },
    ],
    packages: [
      { name: "Glow Package", price: "₹4,500", duration: "Facial + Hair Spa + Manicure" },
      { name: "Pamper Package", price: "₹6,500", duration: "Full Body + Facial + Hair" },
      { name: "Pre-Party Glam", price: "₹5,000", duration: "Makeup + Hair Styling" },
      { name: "Monthly Membership", price: "₹8,000", duration: "4 Services/month" },
      { name: "Couple's Package", price: "₹7,500", duration: "His & Her Grooming" },
      { name: "Complete Bridal", price: "₹35,000", duration: "All Ceremonies Included" },
    ],
  };

  return (
    <section id="pricing" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-primary font-medium uppercase tracking-wider text-sm mb-4">
            Transparent Pricing
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
            Our Price List
          </h2>
          <div className="gold-line mb-6" />
          <p className="text-muted-foreground">
            Premium services at competitive prices. All prices are inclusive of consultation.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-background border border-border text-foreground hover:border-primary/50"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Price List */}
        <div className="max-w-4xl mx-auto bg-card rounded-2xl border border-border overflow-hidden shadow-elegant">
          {/* Header */}
          <div className="bg-secondary px-8 py-4 flex items-center justify-between">
            <h3 className="font-display text-xl font-semibold text-secondary-foreground">
              {categories.find((c) => c.id === activeCategory)?.name} Services
            </h3>
            <Button variant="outline" size="sm" className="text-secondary-foreground border-secondary-foreground/30 hover:bg-secondary-foreground/10">
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>

          {/* Price Items */}
          <div className="divide-y divide-border">
            {priceData[activeCategory]?.map((item, index) => (
              <div
                key={index}
                className="px-8 py-5 flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{item.name}</h4>
                  {item.duration && (
                    <p className="text-sm text-muted-foreground mt-0.5">{item.duration}</p>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xl font-display font-semibold text-primary">
                    {item.price}
                  </span>
                  <a href="#booking">
                    <Button size="sm" variant="ghost" className="text-primary hover:bg-primary/10">
                      Book
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Note */}
          <div className="bg-muted/50 px-8 py-4">
            <p className="text-sm text-muted-foreground text-center">
              * Prices may vary based on hair length and service complexity. GST applicable.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceList;
