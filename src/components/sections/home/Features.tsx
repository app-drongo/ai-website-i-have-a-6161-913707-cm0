'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Zap,
  Shield,
  Smartphone,
  Palette,
  BarChart3,
  Code2,
  Users,
  CheckCircle,
  Database,
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: 'Instant Form Creation',
      description:
        'Build professional forms in minutes with our intuitive drag-and-drop interface. No coding required.',
      badge: 'Speed',
    },
    {
      icon: Palette,
      title: 'Custom Branding',
      description:
        'Match your brand perfectly with custom themes, colors, fonts, and your own domain.',
      badge: 'Design',
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description:
        'Track form performance, conversion rates, and user behavior with detailed insights.',
      badge: 'Analytics',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'GDPR compliant with SSL encryption, data protection, and secure cloud storage.',
      badge: 'Security',
    },
    {
      icon: Smartphone,
      title: 'Mobile Optimized',
      description:
        'Forms that look perfect on any device with responsive design and touch-friendly controls.',
      badge: 'Mobile',
    },
    {
      icon: Code2,
      title: 'Advanced Logic',
      description: 'Create smart forms with conditional fields, skip logic, and dynamic content.',
      badge: 'Logic',
    },
    {
      icon: Database,
      title: 'Powerful Integrations',
      description:
        'Connect with 500+ apps including Zapier, Slack, Google Sheets, and CRM systems.',
      badge: 'Integration',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description:
        'Work together with your team, share forms, and manage permissions effortlessly.',
      badge: 'Teamwork',
    },
    {
      icon: CheckCircle,
      title: 'Smart Validation',
      description: 'Reduce errors with intelligent field validation and real-time form checking.',
      badge: 'Quality',
    },
  ];

  const handleStartBuilding = () => {
    window.location.href = '/signup';
  };

  const handleViewDemo = () => {
    window.location.href = '/demo';
  };

  return (
    <section className="py-24 bg-gradient-to-b from-background via-muted/10 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <Badge variant="outline" className="mb-6 px-6 py-2 text-sm border-primary/20">
            Powerful Features
          </Badge>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            Everything You Need to Build
            <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Amazing Forms
            </span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            FormFlow combines simplicity with power, giving you professional form building tools
            that scale with your business needs.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/40 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1"
              >
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

                <CardHeader className="relative pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="size-14 rounded-2xl bg-gradient-to-br from-primary/15 to-accent/15 flex items-center justify-center group-hover:from-primary/25 group-hover:to-accent/25 transition-all duration-300 group-hover:scale-110">
                      <Icon className="size-7 text-primary group-hover:text-primary transition-colors duration-300" />
                    </div>
                    <Badge variant="secondary" className="text-xs font-medium bg-muted/50">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors duration-300 leading-tight">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative pt-0">
                  <CardDescription className="text-base leading-relaxed text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Subtle Border Animation */}
                <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-primary/20 transition-all duration-300" />

                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Card>
            );
          })}
        </div>

        {/* Enhanced Bottom CTA */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Data Collection?</h3>
            <p className="text-muted-foreground text-lg">
              Join thousands of businesses already using FormFlow to create better forms and collect
              better data.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleStartBuilding}
              className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:scale-105 text-lg"
            >
              Start Building Forms
            </button>
            <button
              onClick={handleViewDemo}
              className="px-8 py-4 border-2 border-border hover:border-primary/30 rounded-xl font-semibold hover:bg-muted/50 transition-all duration-300 text-lg"
            >
              Watch Demo
            </button>
          </div>

          <p className="text-sm text-muted-foreground mt-6">
            ✨ No credit card required • 14-day free trial • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
