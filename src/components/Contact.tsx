import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Calendar, ArrowRight, Send } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-24 bg-gradient-calm">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Partner With Us
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to transform mental health support at your institution? Let's discuss how our 
            digital platform can benefit your students and campus community.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8 animate-fade-in">
            <Card className="p-8 border-border/50 bg-card/50 backdrop-blur">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl">Get in Touch</CardTitle>
                <CardDescription className="text-base">
                  Our team is ready to help you implement a comprehensive digital mental health solution.
                </CardDescription>
              </CardHeader>
              
              <CardContent className="p-0 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-muted-foreground">partnerships@mentalhealthsystem.edu</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <div className="font-semibold">Phone</div>
                    <div className="text-muted-foreground">+1 (555) 123-4567</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold">Office</div>
                    <div className="text-muted-foreground">123 University Ave, Education City, EC 12345</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <div className="font-semibold">Schedule a Demo</div>
                    <div className="text-muted-foreground">Book a personalized platform demonstration</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="space-y-4">
              <Button size="lg" className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300 group">
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Demo
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button variant="outline" size="lg" className="w-full border-primary/30 hover:bg-primary/5">
                Download Information Package
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="p-8 border-border/50 bg-card/50 backdrop-blur animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <CardHeader className="p-0 mb-6">
              <CardTitle className="text-2xl">Send us a Message</CardTitle>
              <CardDescription className="text-base">
                Tell us about your institution and we'll get back to you within 24 hours.
              </CardDescription>
            </CardHeader>
            
            <CardContent className="p-0">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Name</label>
                    <Input placeholder="Your full name" className="border-border/50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Title</label>
                    <Input placeholder="Your role/position" className="border-border/50" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Institution</label>
                  <Input placeholder="University or college name" className="border-border/50" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input type="email" placeholder="your.email@university.edu" className="border-border/50" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Student Population</label>
                  <Input placeholder="Approximate number of students" className="border-border/50" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <Textarea 
                    placeholder="Tell us about your current mental health resources and what you're looking to improve..."
                    className="min-h-[120px] border-border/50" 
                  />
                </div>
                
                <Button type="submit" size="lg" className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300 group">
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;