import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const Team = () => {
  const team = [
    {
      name: "Priya Sharma",
      role: "Senior Hair Stylist",
      experience: "12 years",
      specialization: "Color & Highlights",
      image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=400&auto=format&fit=crop",
      instagram: "@priya_styles",
    },
    {
      name: "Rahul Mehta",
      role: "Creative Director",
      experience: "15 years",
      specialization: "Bridal & Fashion",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
      instagram: "@rahul_luxe",
    },
    {
      name: "Ananya Patel",
      role: "Skin Specialist",
      experience: "8 years",
      specialization: "Advanced Facials",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
      instagram: "@ananya_skin",
    },
    {
      name: "Vikram Singh",
      role: "Master Barber",
      experience: "10 years",
      specialization: "Men's Grooming",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop",
      instagram: "@vikram_barber",
    },
  ];

  return (
    <section id="team" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium uppercase tracking-wider text-sm mb-4">
            Expert Team
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
            Meet Our Stylists
          </h2>
          <div className="gold-line mb-6" />
          <p className="text-muted-foreground">
            Our certified professionals bring years of expertise and passion to every service
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border card-hover"
            >
              {/* Image */}
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="opacity-100 group-hover:opacity-100">
                  <h3 className="font-display text-xl font-semibold text-secondary-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary text-sm font-medium mb-2">{member.role}</p>
                  
                  {/* Hidden details on hover */}
                  <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-500">
                    <div className="pt-3 border-t border-secondary-foreground/20 mt-3 space-y-2">
                      <p className="text-secondary-foreground/70 text-sm">
                        <span className="text-secondary-foreground/50">Experience:</span> {member.experience}
                      </p>
                      <p className="text-secondary-foreground/70 text-sm">
                        <span className="text-secondary-foreground/50">Speciality:</span> {member.specialization}
                      </p>
                      <div className="flex items-center gap-3 pt-2">
                        <a
                          href={`https://instagram.com/${member.instagram.replace("@", "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
                        >
                          <Instagram className="w-4 h-4" />
                          {member.instagram}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Book Button */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                <a href="#booking">
                  <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg">
                    Book with {member.name.split(" ")[0]}
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
