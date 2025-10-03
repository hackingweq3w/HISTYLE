import { Sparkles, Heart, TrendingUp, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Sparkles,
    title: "Premium Quality",
    description: "Handpicked collection of finest fabrics and materials ensuring lasting elegance",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Each piece is carefully curated with attention to detail and passion for fashion",
  },
  {
    icon: TrendingUp,
    title: "Latest Trends",
    description: "Stay ahead with our constantly updated collection of trending styles",
  },
  {
    icon: Shield,
    title: "Secure Shopping",
    description: "Safe and secure payment options with hassle-free returns and exchanges",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-purple-200 via-pink-100 to-purple-50">
      <div className="container px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            About{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              The Hi-Style
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            The Hi-Style is your ultimate destination for premium women's fashion. We believe every woman deserves to feel confident and beautiful in what she wears. Our carefully curated collection brings together timeless elegance and contemporary trends, making high-end fashion accessible to all.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-border bg-background/50 backdrop-blur hover:shadow-lg transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center space-y-4">
                <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold text-lg">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Story Section */}
        <div className="max-w-4xl mx-auto">
          <Card className="border-border bg-background/80 backdrop-blur overflow-hidden">
            <CardContent className="p-8 md:p-12 space-y-6">
              <h3 className="text-3xl font-bold text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Our Story
              </h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded with a passion for empowering women through fashion, The Hi-Style has grown from a small boutique into a trusted name in online fashion retail. We understand that fashion is more than just clothing—it's a form of self-expression, confidence, and joy.
                </p>
                <p>
                  Our team works tirelessly to bring you the latest trends from around the world, while ensuring that every piece meets our high standards of quality and style. From elegant dresses for special occasions to casual everyday wear, we have something for every woman, every occasion, and every mood.
                </p>
                <p className="font-medium text-foreground">
                  Join thousands of happy customers who have made The Hi-Style their go-to destination for all things fashion. Because at The Hi-Style, we believe that style is not just about what you wear—it's about how you wear it with confidence!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
