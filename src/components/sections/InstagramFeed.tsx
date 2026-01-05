import { Instagram, Heart, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const InstagramFeed = () => {
  const posts = [
    {
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=400&auto=format&fit=crop",
      likes: 234,
      comments: 12,
    },
    {
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=400&auto=format&fit=crop",
      likes: 456,
      comments: 28,
    },
    {
      image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=400&auto=format&fit=crop",
      likes: 321,
      comments: 15,
    },
    {
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=400&auto=format&fit=crop",
      likes: 567,
      comments: 34,
    },
    {
      image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=400&auto=format&fit=crop",
      likes: 289,
      comments: 19,
    },
    {
      image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=400&auto=format&fit=crop",
      likes: 412,
      comments: 22,
    },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-0.5">
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                <Instagram className="w-6 h-6 text-foreground" />
              </div>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-foreground">@luxestudio</h3>
              <p className="text-muted-foreground text-sm">Follow us for daily inspiration</p>
            </div>
          </div>
          <a
            href="https://instagram.com/luxestudio"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400 text-white hover:opacity-90">
              Follow on Instagram
            </Button>
          </a>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {posts.map((post, index) => (
            <a
              key={index}
              href="https://instagram.com/luxestudio"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-lg"
            >
              <img
                src={post.image}
                alt={`Instagram post ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-secondary/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                <div className="flex items-center gap-1 text-secondary-foreground">
                  <Heart className="w-4 h-4 fill-current" />
                  <span className="text-sm font-medium">{post.likes}</span>
                </div>
                <div className="flex items-center gap-1 text-secondary-foreground">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">{post.comments}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
