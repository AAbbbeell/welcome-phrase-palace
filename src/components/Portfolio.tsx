
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const Portfolio = () => {
  const projects = [
    {
      title: "E-commerce Growth Campaign",
      description: "Increased online sales by 300% through targeted social media advertising and email marketing automation.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      tags: ["Social Media", "Email Marketing", "Analytics"],
      results: "+300% Sales Growth"
    },
    {
      title: "SaaS Lead Generation",
      description: "Generated 500+ qualified leads per month through strategic content marketing and LinkedIn advertising.",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=600&h=400&fit=crop",
      tags: ["Content Marketing", "LinkedIn Ads", "Lead Generation"],
      results: "500+ Monthly Leads"
    },
    {
      title: "Brand Awareness Campaign",
      description: "Built brand recognition from 15% to 75% in target market through integrated digital marketing approach.",
      image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=600&h=400&fit=crop",
      tags: ["Brand Strategy", "Social Media", "Influencer Marketing"],
      results: "+400% Brand Recognition"
    },
    {
      title: "Local Business SEO",
      description: "Improved local search rankings to #1 position for 20+ keywords, driving 200% increase in foot traffic.",
      image: "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=600&h=400&fit=crop",
      tags: ["SEO", "Local Marketing", "Google Ads"],
      results: "+200% Foot Traffic"
    }
  ];

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Portfolio</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Real results from real campaigns. See how I've helped businesses achieve their digital marketing goals.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover-scale animate-fade-in group">
              <div className="relative">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="bg-background/90 text-foreground">
                    {project.results}
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <Button variant="outline" size="sm" className="group">
                  View Case Study
                  <ExternalLink className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
