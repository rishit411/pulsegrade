import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, TrendingDown, Clock, DollarSign, Users, Target, BarChart3, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SharedNavbar from '@/components/SharedNavbar';
import { RevenueLossChart, ProblemTimeline } from '@/components/PageVisuals';

const Problem = () => {
  const navigate = useNavigate();
  const [lostRevenue, setLostRevenue] = useState(11.8);
  
  // Button handlers
  const handleSeeSolution = () => {
    navigate('/solution');
  };
  
  const handleGetDemo = () => {
    alert('Demo request submitted! Our team will contact you within 24 hours.');
  };
  
  const handleLearnMore = () => {
    navigate('/how-it-helps');
  };
  const [incidents, setIncidents] = useState(347);
  const [affectedUsers, setAffectedUsers] = useState(28567);
  const [detectionDelay, setDetectionDelay] = useState(23);

  useEffect(() => {
    const interval = setInterval(() => {
      setLostRevenue(prev => prev + Math.random() * 0.5);
      setIncidents(prev => prev + Math.floor(Math.random() * 3));
      setAffectedUsers(prev => prev + Math.floor(Math.random() * 100));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen text-enterprise relative z-10">
      <SharedNavbar />

      {/* Hero Section */}
      <section className="px-6 py-16 bg-gradient-to-br from-destructive/10 via-background to-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-destructive/20 text-destructive border-destructive/30 mb-6 text-lg px-4 py-2">
              <AlertTriangle className="w-5 h-5 mr-2" />
              CRITICAL BUSINESS IMPACT
            </Badge>
            <h1 className="text-6xl font-bold text-foreground mb-8 leading-tight">
              E-commerce revenue bleeds
              <span className="text-destructive"> in the dark</span>
            </h1>
            <p className="text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Every minute, millions in revenue slip through broken funnels while teams scramble to understand what's happening. 
              By the time you know there's a problem, <span className="text-destructive font-semibold">the damage is already done</span>.
            </p>
          </div>

          {/* Live Problem Metrics Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <Card className="glass p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-destructive/20 to-transparent"></div>
              <div className="relative z-10">
                <DollarSign className="w-12 h-12 text-destructive mx-auto mb-6" />
                <p className="text-4xl font-bold text-destructive animate-count-up mb-2">
                  ₹{lostRevenue.toFixed(1)} Cr
                </p>
                <p className="text-sm text-muted-foreground mb-4">Lost this month</p>
                <div className="w-full h-2 bg-destructive/20 rounded-full">
                  <div className="w-full h-2 bg-destructive rounded-full animate-pulse"></div>
                </div>
                <p className="text-xs text-destructive mt-2 animate-pulse">
                  +₹{(Math.random() * 0.1).toFixed(2)} Cr in last 5 minutes
                </p>
              </div>
            </Card>

            <Card className="glass p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-warning/20 to-transparent"></div>
              <div className="relative z-10">
                <AlertTriangle className="w-12 h-12 text-warning mx-auto mb-6" />
                <p className="text-4xl font-bold text-warning animate-count-up mb-2">
                  {incidents.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground mb-4">Incidents this quarter</p>
                <div className="w-full h-2 bg-warning/20 rounded-full">
                  <div className="w-3/4 h-2 bg-warning rounded-full animate-pulse"></div>
                </div>
                <p className="text-xs text-warning mt-2">
                  +{Math.floor(Math.random() * 5)} new incidents today
                </p>
              </div>
            </Card>

            <Card className="glass p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
              <div className="relative z-10">
                <Clock className="w-12 h-12 text-primary mx-auto mb-6" />
                <p className="text-4xl font-bold text-primary mb-2">{detectionDelay} min</p>
                <p className="text-sm text-muted-foreground mb-4">Average detection time</p>
                <div className="w-full h-2 bg-primary/20 rounded-full">
                  <div className="w-1/2 h-2 bg-primary rounded-full animate-pulse"></div>
                </div>
                <p className="text-xs text-primary mt-2">
                  Industry standard: 15-45 minutes
                </p>
              </div>
            </Card>

            <Card className="glass p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-destructive/20 to-transparent"></div>
              <div className="relative z-10">
                <Users className="w-12 h-12 text-destructive mx-auto mb-6" />
                <p className="text-4xl font-bold text-destructive animate-count-up mb-2">
                  {(affectedUsers / 1000).toFixed(0)}K
                </p>
                <p className="text-sm text-muted-foreground mb-4">Users affected daily</p>
                <div className="w-full h-2 bg-destructive/20 rounded-full">
                  <div className="w-2/3 h-2 bg-destructive rounded-full animate-pulse"></div>
                </div>
                <p className="text-xs text-destructive mt-2">
                  -31% conversion rate impact
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* The Hidden Cost of Revenue Leakage */}
      <section className="px-6 py-16 border-t border-border/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-6">The Hidden Cost of Revenue Leakage</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Most e-commerce companies lose 15-25% of potential revenue to silent technical failures. 
              Here's what's happening behind the scenes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Revenue Loss Visualization */}
            <Card className="glass p-8">
              <RevenueLossChart lostRevenue={lostRevenue} />
              <div className="mt-6 space-y-4">
                <h3 className="text-xl font-bold text-foreground">Revenue Bleeding Points</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 rounded-lg bg-destructive/10 border border-destructive/30">
                    <span className="text-sm text-foreground">Payment gateway timeouts</span>
                    <Badge variant="destructive">-₹12.3 Cr/month</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-warning/10 border border-warning/30">
                    <span className="text-sm text-foreground">Mobile checkout failures</span>
                    <Badge className="bg-warning/20 text-warning border-warning/30">-₹8.7 Cr/month</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-primary/10 border border-primary/30">
                    <span className="text-sm text-foreground">API rate limit breaches</span>
                    <Badge className="bg-primary/20 text-primary border-primary/30">-₹5.2 Cr/month</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-muted/10 border border-muted/30">
                    <span className="text-sm text-foreground">Database connection drops</span>
                    <Badge className="bg-muted/20 text-muted-foreground border-muted/30">-₹3.1 Cr/month</Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Problem Timeline */}
            <Card className="glass p-8">
              <ProblemTimeline />
              <div className="mt-6 p-4 rounded-lg bg-destructive/10 border border-destructive/30">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  <span className="font-bold text-destructive">The 47-Minute Problem</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  On average, it takes 47 minutes from when an issue starts to when it's fixed. 
                  During this time, <span className="text-destructive font-semibold">₹4.7 Cr in revenue is lost</span> 
                  due to detection lag and investigation delays.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Industry Impact Statistics */}
      <section className="px-6 py-16 bg-gradient-to-br from-card/50 to-background border-t border-border/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-6">Industry-Wide Impact</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The problem is bigger than individual companies. Here's what the data shows across the e-commerce industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="glass p-8 text-center">
              <BarChart3 className="w-16 h-16 text-destructive mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-destructive mb-4">₹2.3 Lakh Cr</h3>
              <p className="text-lg font-semibold text-foreground mb-2">Annual Revenue Lost</p>
              <p className="text-sm text-muted-foreground">
                Across Indian e-commerce due to undetected technical issues and delayed incident response
              </p>
            </Card>

            <Card className="glass p-8 text-center">
              <Target className="w-16 h-16 text-warning mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-warning mb-4">73%</h3>
              <p className="text-lg font-semibold text-foreground mb-2">Of Companies Affected</p>
              <p className="text-sm text-muted-foreground">
                Experience significant revenue loss due to poor incident detection and response capabilities
              </p>
            </Card>

            <Card className="glass p-8 text-center">
              <Clock className="w-16 h-16 text-primary mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-primary mb-4">23 min</h3>
              <p className="text-lg font-semibold text-foreground mb-2">Average Detection Time</p>
              <p className="text-sm text-muted-foreground">
                Industry standard for identifying revenue-impacting incidents in production systems
              </p>
            </Card>
          </div>

          {/* Real Customer Pain Points */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="glass p-8">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-16 h-16 rounded-lg bg-destructive/20 flex items-center justify-center">
                  <AlertTriangle className="w-8 h-8 text-destructive" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Silent Revenue Killers</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Payment gateway timeouts, mobile checkout failures, and API degradations happen without warning. 
                    Teams discover these issues hours after they start, when millions are already lost.
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 rounded-lg bg-destructive/10 border border-destructive/30">
                  <div>
                    <span className="text-sm font-medium text-foreground">Gateway timeout spike</span>
                    <p className="text-xs text-muted-foreground">Started 2h ago, detected 47min later</p>
                  </div>
                  <Badge variant="destructive">-₹2.1 Cr/day</Badge>
                </div>
                <div className="flex justify-between items-center p-4 rounded-lg bg-warning/10 border border-warning/30">
                  <div>
                    <span className="text-sm font-medium text-foreground">Mobile checkout errors</span>
                    <p className="text-xs text-muted-foreground">Affecting 34% of mobile users</p>
                  </div>
                  <Badge className="bg-warning/20 text-warning border-warning/30">-₹1.8 Cr/day</Badge>
                </div>
                <div className="flex justify-between items-center p-4 rounded-lg bg-primary/10 border border-primary/30">
                  <div>
                    <span className="text-sm font-medium text-foreground">API rate limit hits</span>
                    <p className="text-xs text-muted-foreground">Peak traffic causing failures</p>
                  </div>
                  <Badge className="bg-primary/20 text-primary border-primary/30">-₹0.9 Cr/day</Badge>
                </div>
              </div>
            </Card>

            <Card className="glass p-8">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-16 h-16 rounded-lg bg-warning/20 flex items-center justify-center">
                  <Clock className="w-8 h-8 text-warning" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Detection Lag Crisis</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Current monitoring tools focus on infrastructure, not business impact. 
                    Teams get alerts about server CPU usage but miss the fact that checkout conversion dropped 40%.
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="relative">
                  <div className="flex justify-between text-sm text-muted-foreground mb-3">
                    <span>Issue starts</span>
                    <span>Team notified</span>
                    <span>Fix deployed</span>
                  </div>
                  <div className="w-full h-4 bg-card rounded-full relative overflow-hidden">
                    <div className="absolute left-0 w-1/6 h-4 bg-success rounded-l-full"></div>
                    <div className="absolute left-1/6 w-2/3 h-4 bg-warning"></div>
                    <div className="absolute right-0 w-1/6 h-4 bg-destructive rounded-r-full"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-stream"></div>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground mt-2">
                    <span>0 min</span>
                    <span>23 min</span>
                    <span>47 min</span>
                  </div>
                </div>
                <div className="text-center p-4 rounded-lg bg-destructive/10 border border-destructive/30">
                  <p className="text-lg font-bold text-destructive mb-1">
                    ₹4.7 Cr lost during detection lag
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Average revenue impact while teams scramble to identify and fix issues
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-6 py-16 border-t border-border/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">Ready to Stop the Revenue Bleeding?</h2>
          <p className="text-xl text-muted-foreground mb-12">
            See how PulseGrade detects revenue-impacting issues in seconds, not minutes, 
            and gives you the exact financial impact before your P&L takes a hit.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow transition-all duration-300 text-lg px-8 py-4"
              onClick={() => navigate('/solution')}
            >
              See Our Solution <Zap className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-primary/30 text-primary hover:bg-primary/10 text-lg px-8 py-4"
            >
              Request Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Problem;