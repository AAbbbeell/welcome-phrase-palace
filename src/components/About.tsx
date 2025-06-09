
import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, TrendingUp, Target } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Award, label: "Years Experience", value: "5+" },
    { icon: Users, label: "Happy Clients", value: "100+" },
    { icon: TrendingUp, label: "Growth Rate", value: "250%" },
    { icon: Target, label: "Campaigns Run", value: "200+" },
  ];

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Passionate digital marketer with expertise in driving growth through data-driven strategies and creative campaigns.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-2xl font-semibold">My Story</h3>
            <p className="text-muted-foreground">
              With over 5 years of experience in digital marketing, I've helped businesses of all sizes achieve their online goals. My approach combines creativity with analytics to deliver campaigns that not only look great but drive measurable results.
            </p>
            <p className="text-muted-foreground">
              I specialize in social media marketing, content strategy, SEO, and paid advertising across multiple platforms. My goal is to help brands connect with their audience and build lasting relationships that drive business growth.
            </p>
          </div>
          
          <div className="animate-scale-in">
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop"
              alt="Digital Marketing Workspace"
              className="rounded-xl shadow-lg"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center hover-scale animate-fade-in">
              <CardContent className="p-6">
                <stat.icon className="h-8 w-8 mx-auto mb-4 text-primary" />
                <div className="text-2xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
