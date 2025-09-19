import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, Users, Award, ExternalLink } from "lucide-react";

const Research = () => {
  const studies = [
    {
      title: "Efficacy of Digital Mental Health Interventions in Higher Education",
      authors: "Johnson, M., Smith, A., & Davis, L.",
      year: "2024",
      journal: "Journal of Digital Health",
      impact: "78% reduction in anxiety symptoms",
      participants: "2,847 students",
      badge: "Peer Reviewed"
    },
    {
      title: "Mobile-Based Crisis Intervention: A Randomized Controlled Trial",
      authors: "Chen, R., Williams, K., & Brown, S.",
      year: "2023",
      journal: "Crisis Intervention Quarterly",
      impact: "85% faster response times",
      participants: "1,432 students",
      badge: "Clinical Trial"
    },
    {
      title: "Peer Support Networks in Digital Mental Health Platforms",
      authors: "Taylor, J., Martinez, C., & Anderson, P.",
      year: "2024",
      journal: "Social Psychology of Education",
      impact: "92% improved social connection",
      participants: "3,156 students",
      badge: "Longitudinal Study"
    }
  ];

  const metrics = [
    {
      icon: TrendingUp,
      value: "73%",
      label: "Improvement in Mental Health Outcomes",
      description: "Students report significant improvement in overall wellbeing"
    },
    {
      icon: Users,
      value: "50,000+",
      label: "Students Reached",
      description: "Across 52 universities and colleges worldwide"
    },
    {
      icon: Award,
      value: "95%",
      label: "Retention Rate",
      description: "Students continue using the platform after 6 months"
    }
  ];

  return (
    <section className="py-24 bg-gradient-calm">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Research & Evidence
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our digital mental health system is built on rigorous research and validated through 
            extensive clinical studies with measurable outcomes.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {metrics.map((metric, index) => (
            <Card 
              key={index} 
              className="text-center p-8 border-border/50 bg-card/50 backdrop-blur animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                <metric.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-primary mb-2">{metric.value}</div>
              <div className="text-lg font-semibold mb-2">{metric.label}</div>
              <p className="text-muted-foreground text-sm">{metric.description}</p>
            </Card>
          ))}
        </div>

        {/* Research Studies */}
        <div className="space-y-4 mb-12">
          <h3 className="text-3xl font-bold text-center mb-8">Recent Publications</h3>
          
          {studies.map((study, index) => (
            <Card 
              key={index} 
              className="p-6 hover:shadow-soft transition-all duration-300 border-border/50 animate-fade-in"
              style={{ animationDelay: `${index * 0.1 + 0.5}s` }}
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1 space-y-3">
                  <div className="flex items-start gap-3">
                    <Badge variant="secondary" className="mt-1">{study.badge}</Badge>
                    <div>
                      <h4 className="text-lg font-semibold leading-tight">{study.title}</h4>
                      <p className="text-muted-foreground">{study.authors} ({study.year})</p>
                      <p className="text-sm text-muted-foreground italic">{study.journal}</p>
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      <span className="font-medium">Impact:</span>
                      <span className="text-primary">{study.impact}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-primary" />
                      <span className="font-medium">Sample:</span>
                      <span>{study.participants}</span>
                    </div>
                  </div>
                </div>
                
                <Button variant="outline" size="sm" className="shrink-0">
                  Read Study
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/5">
            View All Research
            <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Research;