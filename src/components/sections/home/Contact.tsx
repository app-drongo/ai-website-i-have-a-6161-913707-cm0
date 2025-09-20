'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Mail,
  Phone,
  MessageSquare,
  Clock,
  Send,
  Users,
  Headphones,
  MapPin,
  Zap,
  Shield,
  BarChart3,
} from 'lucide-react';

export default function Contact() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    formType: '',
    message: '',
  });

  // ACTION_PLACEHOLDER_START
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('FormFlow contact form submitted:', formData);
    // Process form submission
    router.push('/');
  };

  const handleStartBuilding = () => {
    router.push('/');
  };

  const handleLiveChat = () => {
    // Open chat widget or modal
    console.log('Opening FormFlow live chat');
  };
  // ACTION_PLACEHOLDER_END

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Get help with form building',
      contact: 'support@formflow.com',
      action: 'Send Email',
      availability: 'Response within 2 hours',
    },
    {
      icon: MessageSquare,
      title: 'Live Chat',
      description: 'Instant form builder assistance',
      contact: 'Available 24/7',
      action: 'Start Chat',
      availability: 'Average response: 30 seconds',
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Enterprise customers only',
      contact: '+1 (555) FORMFLOW',
      action: 'Schedule Call',
      availability: 'Mon-Fri, 9AM-6PM EST',
    },
  ];

  const formTypes = [
    'Contact Forms',
    'Survey Forms',
    'Registration Forms',
    'Feedback Forms',
    'Order Forms',
    'Lead Generation',
    'Event Registration',
    'Other',
  ];

  const stats = [
    {
      icon: Users,
      number: '25,000+',
      label: 'Form Creators',
    },
    {
      icon: BarChart3,
      number: '2M+',
      label: 'Forms Created',
    },
    {
      icon: Zap,
      number: '99.9%',
      label: 'Uptime',
    },
    {
      icon: Shield,
      number: 'SOC 2',
      label: 'Compliant',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-muted/30 via-background to-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-2 bg-primary/10 text-primary border-primary/20"
          >
            <MessageSquare className="size-3 mr-2" />
            Contact FormFlow
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Build
            <span className="block bg-gradient-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent">
              Amazing Forms?
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Join 25,000+ creators building powerful forms with FormFlow. Get expert help or start
            creating your first form today.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16 max-w-4xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center p-4">
                <div className="size-12 mx-auto mb-3 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="size-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Contact Form */}
          <Card className="border-border/50 shadow-lg">
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl flex items-center gap-2">
                <Send className="size-6 text-primary" />
                Get FormFlow Help
              </CardTitle>
              <CardDescription className="text-base">
                Tell us about your form building needs and we'll help you get started.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Sarah Johnson"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="sarah@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      placeholder="Acme Corp"
                    />
                  </div>
                  <div>
                    <label htmlFor="formType" className="block text-sm font-medium mb-2">
                      Form Type Needed
                    </label>
                    <select
                      id="formType"
                      name="formType"
                      value={formData.formType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                    >
                      <option value="">Select form type</option>
                      {formTypes.map((type, index) => (
                        <option key={index} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    How can FormFlow help you? *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                    placeholder="I need help creating customer feedback forms for my restaurant chain. Looking for custom branding and analytics features..."
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button type="submit" className="flex-1 text-base py-6 group">
                    Send Message to FormFlow
                    <Send className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleStartBuilding}
                    className="flex-1 text-base py-6"
                  >
                    Start Building Forms
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Quick Contact Methods */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Headphones className="size-5 text-primary" />
                FormFlow Support Channels
              </h3>
              <div className="grid gap-4">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon;
                  return (
                    <Card
                      key={index}
                      className="border-border/50 hover:border-primary/30 transition-all cursor-pointer group hover:shadow-md"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <Icon className="size-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{method.title}</h4>
                            <p className="text-sm text-muted-foreground mb-2">
                              {method.description}
                            </p>
                            <p className="font-medium text-primary mb-1">{method.contact}</p>
                            <p className="text-xs text-muted-foreground">{method.availability}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* FormFlow Office */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <MapPin className="size-5 text-primary" />
                  FormFlow Headquarters
                </h3>
                <div className="space-y-3">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">San Francisco</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          123 Form Builder Lane, Suite 400
                          <br />
                          San Francisco, CA 94105
                        </p>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        PST (UTC-8)
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Support Hours */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Clock className="size-5 text-primary" />
                  FormFlow Support Hours
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Live Chat</span>
                    <span className="text-primary font-medium">24/7 Available</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Email Support</span>
                    <span>24/7 (2hr response)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Phone Support</span>
                    <span>Mon-Fri, 9AM-6PM PST</span>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/20">
                  <p className="text-sm font-medium flex items-center gap-2 mb-2">
                    <Users className="size-4 text-primary" />
                    Enterprise FormFlow Support
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Dedicated account manager, priority support, and custom form consultation
                    included
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl border border-primary/10">
          <h3 className="text-2xl font-bold mb-4">Ready to Start Building Forms?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join thousands of businesses using FormFlow to create beautiful, functional forms. Start
            your free account today - no credit card required.
          </p>
          <Button onClick={handleStartBuilding} size="lg" className="text-base px-8 py-6">
            Build Your First Form Free
            <Zap className="ml-2 size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
