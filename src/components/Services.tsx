
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, Target, BarChart3, Globe, MessageSquare } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: TrendingUp,
      title: "Social Media Marketing",
      description: "Strategic social media campaigns that build brand awareness and drive engagement across all major platforms."
    },
    {
      icon: Target,
      title: "Paid Advertising",
      description: "ROI-focused ad campaigns on Google, Facebook, Instagram, and LinkedIn that convert prospects into customers."
    },
    {
      icon: Globe,
      title: "SEO & Content Strategy",
      description: "Data-driven content strategies and SEO optimization to improve organic visibility and search rankings."
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description: "Comprehensive performance tracking and detailed reporting to measure campaign success and optimize ROI."
    },
    {
      icon: Users,
      title: "Brand Strategy",
      description: "Complete brand positioning and messaging strategies that resonate with your target audience."
    },
    {
      icon: MessageSquare,
      title: "Email Marketing",
      description: "Automated email sequences and newsletters that nurture leads and drive customer retention."
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Comprehensive digital marketing solutions tailored to help your business grow and succeed online.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="hover-scale animate-fade-in group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <service.icon className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
