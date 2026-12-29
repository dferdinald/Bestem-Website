import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight, Trophy, Users, Lightbulb, Loader2, ExternalLink } from "lucide-react";
import NewsletterSignup from "./NewsletterSignup";

const FeaturedNews = () => {
  const [newsItems, setNewsItems] = useState<any[]>([]);
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
        setNewsItems([
          {
            id: 1,
            title: "BeSTEM Students Win National Robotics Competition",
            excerpt: "Our robotics team secured first place at the Ghana National STEM Championship, showcasing innovative solutions for sustainable agriculture.",
            date: new Date().toISOString(),
            readTime: "3 min read",
            category: "Achievement",
            icon: Trophy,
            color: "accent",
            featured: true,
            source: "BeSTEM Hub"
          },
          {
            id: 2,
            title: "New Innovation Lab Opens with State-of-the-Art Equipment",
            excerpt: "We've expanded our facilities with a cutting-edge innovation lab featuring 3D printers, IoT devices, and advanced programming stations.",
            date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            readTime: "2 min read",
            category: "Facility",
            icon: Lightbulb,
            color: "innovation",
            featured: false,
            source: "BeSTEM Hub"
          },
          {
            id: 3,
            title: "Partnership with Tech Giants Brings Real-World Experience",
            excerpt: "New collaborations with leading technology companies provide students with mentorship and internship opportunities.",
            date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
            readTime: "4 min read",
            category: "Partnership",
            icon: Users,
            color: "primary",
            featured: false,
            source: "BeSTEM Hub"
          }
        ]);
      setLoading(false);
    };

    fetchNews();
  }, []);

  // Fetch upcoming events
  useEffect(() => {
    const fetchEvents = async () => {
        setUpcomingEvents([
          {
            title: "STEM Career Fair 2024",
            date: "2024-12-15",
            time: "9:00 AM - 4:00 PM",
            description: "Meet industry professionals and explore STEM career paths"
          },
          {
            title: "Innovation Showcase",
            date: "2024-12-28",
            time: "2:00 PM - 6:00 PM",
            description: "Students present their latest projects and inventions"
          },
          {
            title: "Parent-Student Workshop",
            date: "2025-01-10",
            time: "10:00 AM - 12:00 PM",
            description: "Collaborative learning session for families"
          }
        ]);
      setEventsLoading(false);
    };

    fetchEvents();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-primary border-primary">
            Latest Updates
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            News & <span className="text-primary">Events</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Stay updated with the latest achievements, developments, and exciting events happening at BeSTEM Innovation Hub.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Featured News */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Latest News</h3>
            
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : error ? (
              <Card className="bg-white shadow-card">
                <CardContent className="p-8 text-center">
                  <p className="text-muted-foreground">{error}</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {newsItems.map((item) => (
                <Card 
                  key={item.id} 
                  className={`hover:shadow-primary transition-all duration-300 hover:-translate-y-1 bg-white ${
                    item.featured ? 'border-primary/50 shadow-lg' : ''
                  }`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className={`p-2 rounded-lg bg-${item.color}/10`}>
                          <item.icon className={`w-5 h-5 text-${item.color}`} />
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {item.category}
                        </Badge>
                        {item.featured && (
                          <Badge variant="default" className="text-xs bg-accent">
                            Featured
                          </Badge>
                        )}
                      </div>
                    </div>
                    <CardTitle className={`text-xl hover:text-primary transition-colors ${
                      item.featured ? 'text-lg' : 'text-lg'
                    }`}>
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {item.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(item.date)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{item.readTime}</span>
                        </div>
                      </div>
                      {item.url ? (
                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                          <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                            Read More <ExternalLink className="w-4 h-4 ml-1" />
                          </Button>
                        </a>
                      ) : (
                        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                          Read More <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
              </div>
            )}
          </div>

          {/* Upcoming Events */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-foreground">Upcoming Events</h3>
            {eventsLoading ? (
              <Card className="bg-white shadow-card">
                <CardContent className="p-8 text-center">
                  <Loader2 className="w-6 h-6 animate-spin text-primary mx-auto" />
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-white shadow-card">
                <CardContent className="p-6">
                  <div className="space-y-6">
                    {upcomingEvents.every((e) => new Date(e.date) < new Date()) && (
                      <p className="text-sm text-muted-foreground">New dates will be announced soon.</p>
                    )}
                    {upcomingEvents.filter((e) => new Date(e.date) >= new Date()).map((event, index) => (
                      <div key={index} className="border-b border-border last:border-b-0 pb-4 last:pb-0">
                        <h4 className="font-semibold text-foreground mb-2">{event.title}</h4>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(event.date)}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4" />
                            <span>{event.time}</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">{event.description}</p>
                        {event.url && (
                          <a href={event.url} target="_blank" rel="noopener noreferrer" className="inline-block mt-2">
                            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 h-auto p-0">
                              Learn More <ExternalLink className="w-3 h-3 ml-1" />
                            </Button>
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Newsletter Signup */}
            <NewsletterSignup />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedNews;
