import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Brain, 
  Heart, 
  Users, 
  MessageCircle, 
  BarChart3, 
  Shield, 
  Clock, 
  Smartphone,
  BookOpen 
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Assessment",
      description: "Intelligent screening tools that adapt to individual needs and provide personalized mental health insights.",
      gradient: "bg-gradient-primary"
    },
    {
      icon: MessageCircle,
      title: "24/7 Crisis Support",
      description: "Immediate access to crisis intervention resources and emergency support whenever students need help.",
      gradient: "bg-gradient-accent"
    },
    {
      icon: Users,
      title: "Peer Connection",
      description: "Safe spaces for students to connect, share experiences, and build supportive communities.",
      gradient: "bg-gradient-primary"
    },
    {
      icon: BookOpen,
      title: "Educational Resources",
      description: "Comprehensive library of mental health education materials, coping strategies, and wellness content.",
      gradient: "bg-gradient-accent"
    },
    {
      icon: BarChart3,
      title: "Progress Tracking",
      description: "Visual dashboards to monitor wellness journey, mood patterns, and personal growth over time.",
      gradient: "bg-gradient-primary"
    },
    {
      icon: Shield,
      title: "Privacy & Security",
      description: "HIPAA-compliant platform ensuring complete confidentiality and secure data protection.",
      gradient: "bg-gradient-accent"
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description: "Easy appointment booking with counselors that fits around academic schedules and commitments.",
      gradient: "bg-gradient-primary"
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Intuitive mobile app ensuring mental health support is always accessible on any device.",
      gradient: "bg-gradient-accent"
    },
    {
      icon: Heart,
      title: "Wellness Programs",
      description: "Structured programs covering stress management, mindfulness, sleep hygiene, and academic balance.",
      gradient: "bg-gradient-primary"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Comprehensive Features
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our digital platform combines cutting-edge technology with evidence-based mental health practices 
            to provide holistic support for student wellbeing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-glow transition-all duration-300 border-border/50 hover:border-primary/30 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="space-y-4">
                <div className={`w-12 h-12 ${feature.gradient} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;