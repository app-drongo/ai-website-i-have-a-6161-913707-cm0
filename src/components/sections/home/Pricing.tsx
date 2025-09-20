'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap, Users, Building2, Rocket } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

export default function Pricing() {
  const router = useRouter();

  // ACTION_PLACEHOLDER_START
  const handleStarterPlan = () => {
    router.push('/');
  };
  const handleProfessionalPlan = () => {
    router.push('/');
  };
  const handleEnterprisePlan = () => {
    router.push('/');
  };
  const handleScheduleDemo = () => {
    router.push('/');
  };
  // ACTION_PLACEHOLDER_END

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for solo creators and small projects',
      price: 'Free',
      period: '',
      badge: null,
      icon: Users,
      features: [
        'Up to 100 form responses/month',
        '5 active forms',
        'Basic form templates',
        'Email notifications',
        'CSV export',
        'FormFlow branding',
      ],
      cta: 'Start Building Forms',
      popular: false,
      action: handleStarterPlan,
    },
    {
      name: 'Professional',
      description: 'Ideal for growing businesses and teams',
      price: '$19',
      period: '/month',
      badge: 'Most Popular',
      icon: Building2,
      features: [
        'Unlimited form responses',
        'Unlimited active forms',
        'Advanced form logic & branching',
        'Custom themes & branding',
        'Payment integrations (Stripe, PayPal)',
        'Advanced analytics & insights',
        'Team collaboration',
        'Priority email support',
      ],
      cta: 'Start 14-Day Free Trial',
      popular: true,
      action: handleProfessionalPlan,
    },
    {
      name: 'Enterprise',
      description: 'For large organizations with advanced needs',
      price: 'Custom',
      period: '',
      badge: 'Contact Sales',
      icon: Rocket,
      features: [
        'Everything in Professional',
        'White-label solution',
        'Advanced security & compliance',
        'Custom integrations & API',
        'Dedicated account manager',
        '24/7 phone support',
        'Custom onboarding & training',
        'SLA guarantee',
      ],
      cta: 'Contact Sales Team',
      popular: false,
      action: handleEnterprisePlan,
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-4 py-2 bg-accent/10 text-accent border-accent/20"
          >
            Pricing Plans
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Choose Your Perfect
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Form Building Plan
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Start free and scale as you grow. Build beautiful, responsive forms that convert
            visitors into customers. No setup fees, cancel anytime.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-muted/50 rounded-lg border border-muted">
            <button className="px-4 py-2 text-sm font-medium bg-background text-foreground rounded-md shadow-sm border border-primary/20">
              Monthly
            </button>
            <button className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Annual
              <Badge variant="secondary" className="ml-2 text-xs bg-accent/20 text-accent">
                Save 25%
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <Card
                key={index}
                className={cn(
                  'relative overflow-hidden transition-all duration-300 hover:shadow-lg',
                  plan.popular
                    ? 'border-primary/50 shadow-lg shadow-primary/10 scale-105 bg-card/50'
                    : 'border-muted/50 hover:border-primary/20 bg-card'
                )}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1 shadow-lg">
                      <Star className="size-3 mr-1 fill-current" />
                      {plan.badge}
                    </Badge>
                  </div>
                )}

                {/* Background Gradient */}
                {plan.popular && (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
                )}

                <CardHeader className="relative text-center pb-8">
                  {plan.badge && !plan.popular && (
                    <Badge
                      variant="outline"
                      className="mb-4 mx-auto w-fit bg-secondary/10 text-secondary border-secondary/20"
                    >
                      {plan.badge}
                    </Badge>
                  )}

                  <div className="mb-4 mx-auto w-fit">
                    <div
                      className={cn(
                        'size-12 rounded-lg flex items-center justify-center',
                        plan.popular ? 'bg-primary/10' : 'bg-accent/10'
                      )}
                    >
                      <IconComponent
                        className={cn('size-6', plan.popular ? 'text-primary' : 'text-accent')}
                      />
                    </div>
                  </div>

                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <CardDescription className="text-base mb-6">{plan.description}</CardDescription>

                  <div className="flex items-end justify-center gap-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.period && (
                      <span className="text-muted-foreground mb-1">{plan.period}</span>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="relative space-y-6">
                  {/* Features List */}
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Check className="size-3 text-primary" />
                        </div>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button
                    onClick={plan.action}
                    className={cn(
                      'w-full text-base py-6 transition-all duration-200',
                      plan.popular
                        ? 'bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl'
                        : 'hover:bg-primary/5'
                    )}
                    variant={plan.popular ? 'default' : 'outline'}
                  >
                    {plan.popular && <Zap className="size-4 mr-2" />}
                    {plan.cta}
                  </Button>

                  {plan.name === 'Professional' && (
                    <p className="text-center text-sm text-muted-foreground">
                      14-day free trial • No credit card required
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16 max-w-2xl mx-auto">
          <div className="bg-gradient-to-r from-primary/10 via-accent/5 to-secondary/10 rounded-2xl p-8 border border-muted/50">
            <h3 className="text-xl font-semibold mb-4">Need a custom solution?</h3>
            <p className="text-muted-foreground mb-6">
              We work with enterprises to create tailored form solutions that integrate seamlessly
              with your existing workflows and meet your specific compliance requirements.
            </p>
            <Button
              onClick={handleScheduleDemo}
              variant="outline"
              size="lg"
              className="bg-background/50 hover:bg-background border-primary/20 hover:border-primary/40"
            >
              Schedule a Demo Call
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
