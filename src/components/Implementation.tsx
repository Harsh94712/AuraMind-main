import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, ArrowRight, Users, Settings, Rocket } from "lucide-react";

const Implementation = () => {
  const phases = [
    {
      phase: "Phase 1",
      title: "Assessment & Planning",
      duration: "2-4 weeks",
      description: "Comprehensive analysis of current mental health resources and student needs assessment.",
      tasks: [
        "Institutional needs analysis",
        "Student survey and focus groups",
        "Technical infrastructure review",
        "Stakeholder alignment meetings"
      ],
      icon: Users,
      status: "planning"
    },
    {
      phase: "Phase 2", 
      title: "Platform Customization",
      duration: "4-6 weeks",
      description: "Tailored configuration of the digital platform to match institutional requirements.",
      tasks: [
        "Brand integration and customization",
        "Clinical workflow configuration",
        "Integration with existing systems",
        "Security and compliance setup"
      ],
      icon: Settings,
      status: "development"
    },
    {
      phase: "Phase 3",
      title: "Pilot Launch",
      duration: "6-8 weeks",
      description: "Controlled rollout to a select group of students and staff for testing and refinement.",
      tasks: [
        "Beta testing with 100-200 students",
        "Staff training and onboarding",
        "System optimization and bug fixes",
        "Feedback collection and analysis"
      ],
      icon: Rocket,
      status: "testing"
    },
    {
      phase: "Phase 4",
      title: "Full Deployment",
      duration: "2-3 weeks",
      description: "Campus-wide launch with comprehensive support and monitoring systems in place.",
      tasks: [
        "University-wide student access",
        "24/7 technical support activation",
        "Performance monitoring setup",
        "Ongoing optimization protocols"
      ],
      icon: CheckCircle,
      status: "launch"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning': return 'bg-blue-500/10 text-blue-600 border-blue-200';
      case 'development': return 'bg-amber-500/10 text-amber-600 border-amber-200';
      case 'testing': return 'bg-purple-500/10 text-purple-600 border-purple-200';
      case 'launch': return 'bg-green-500/10 text-green-600 border-green-200';
      default: return 'bg-gray-500/10 text-gray-600 border-gray-200';
    }
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Implementation Roadmap
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our proven 4-phase implementation process ensures seamless integration with existing 
            university infrastructure and maximum student adoption.
          </p>
        </div>

        <div className="space-y-8">
          {phases.map((phase, index) => (
            <div key={index} className="relative">
              {/* Connection Line */}
              {index < phases.length - 1 && (
                <div className="absolute left-8 top-20 w-0.5 h-16 bg-gradient-to-b from-primary/30 to-transparent hidden lg:block"></div>
              )}
              
              <Card 
                className="overflow-hidden hover:shadow-glow transition-all duration-300 border-border/50 hover:border-primary/30 animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center shrink-0">
                      <phase.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        <Badge className={getStatusColor(phase.status)}>
                          {phase.phase}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          Duration: {phase.duration}
                        </span>
                      </div>
                      
                      <CardTitle className="text-2xl">{phase.title}</CardTitle>
                      <CardDescription className="text-base">
                        {phase.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground">Key Activities:</h4>
                    <div className="grid md:grid-cols-2 gap-2">
                      {phase.tasks.map((task, taskIndex) => (
                        <div key={taskIndex} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                          <span>{task}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Timeline Summary */}
        <Card className="mt-16 p-8 bg-gradient-accent border-accent/20 animate-fade-in" style={{ animationDelay: '1s' }}>
          <div className="text-center space-y-4">
            <h3 className="text-2xl font-bold text-accent-foreground">
              Total Timeline: 14-21 weeks
            </h3>
            <p className="text-accent-foreground/80 max-w-2xl mx-auto">
              From initial assessment to full campus deployment, our comprehensive approach 
              ensures successful adoption and measurable improvements in student mental health outcomes.
            </p>
            <div className="flex items-center justify-center gap-2 text-accent-foreground/70">
              <span>Ready to get started?</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Implementation;