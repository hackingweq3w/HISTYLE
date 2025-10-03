import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import herobanner from "@/assets/herobanner.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[600px] flex items-center overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50" />

      {/* Content */}
      <div className="container relative z-10 px-4 py-20">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Text Content */}
          <div className="space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              New Collection 2025
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Discover Your{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Perfect Style
              </span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl">
              Elevate your wardrobe with our curated collection of premium
              fashion. From elegant dresses to trendy accessories, find
              everything you need to express your unique style.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 group"
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline">
                View Collection
              </Button>
            </div>
          </div>

          {/* Hero Image */}
        {/* Hero Image */}
<div className="relative animate-scale-in flex justify-center">
  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-3xl" />
  <img
    src={herobanner}
    alt="Fashion Collection"
    className="relative z-10 w-full h-[550px] md:h-[650px] lg:h-[750px] xl:h-[800px] rounded-3xl shadow-2xl object-cover"
  />
</div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
