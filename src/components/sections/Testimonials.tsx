import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Meera Kapoor",
      role: "Regular Client",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 5,
      text: "Best salon experience in Mumbai! The attention to detail and premium service is unmatched. Priya transformed my hair completely, and I've been getting compliments ever since.",
    },
    {
      name: "Arjun Malhotra",
      role: "Business Professional",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5,
      text: "Finally found a salon that understands modern men's grooming. Vikram is an absolute pro, and the ambiance is perfect for relaxation. Highly recommend their premium services.",
    },
    {
      name: "Priyanka Sharma",
      role: "Bride",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      rating: 5,
      text: "Luxe Studio made my wedding day absolutely perfect! The bridal package was worth every rupee. My makeup lasted the entire day, and I felt like a princess.",
    },
    {
      name: "Rohit Gupta",
      role: "Regular Client",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      rating: 5,
      text: "I've been coming here for over a year now. The consistency in service quality is remarkable. Clean, professional, and they always remember my preferences.",
    },
    {
      name: "Anjali Verma",
      role: "Fashion Blogger",
      image: "https://randomuser.me/api/portraits/women/28.jpg",
      rating: 5,
      text: "As someone who's always in front of the camera, I need my hair and makeup to be perfect. Luxe Studio never disappoints. Their facials have transformed my skin completely!",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium uppercase tracking-wider text-sm mb-4">
            Testimonials
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
            What Our Clients Say
          </h2>
          <div className="gold-line mb-6" />
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto relative">
          {/* Quote Icon */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Quote className="w-8 h-8 text-primary" />
          </div>

          {/* Testimonial Card */}
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-elegant border border-border relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative">
              {/* Content */}
              <div className="text-center mb-8">
                <p className="text-lg md:text-xl text-foreground leading-relaxed italic">
                  "{testimonials[activeIndex].text}"
                </p>
              </div>

              {/* Author */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary mb-4">
                  <img
                    src={testimonials[activeIndex].image}
                    alt={testimonials[activeIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-primary fill-current" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
                <h4 className="font-display text-lg font-semibold text-foreground">
                  {testimonials[activeIndex].name}
                </h4>
                <p className="text-muted-foreground text-sm">
                  {testimonials[activeIndex].role}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-border bg-card flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "w-8 bg-primary"
                      : "bg-border hover:bg-primary/50"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-border bg-card flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
