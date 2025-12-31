import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, Zap, Activity, Shield, Clock, Target, Brain, BarChart3, Users, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SharedNavbar from '@/components/SharedNavbar';
import { SolutionArchitecture } from '@/components/PageVisuals';

const Solution = () => {
  const navigate = useNavigate();
  const [detectionTime, setDetectionTime] = useState(47);
  
  // Button handlers
  const handleStartTrial = () => {
    alert('Free trial activated! Check your email for setup instructions.');
  };
  
  const handleRequestDemo = () => {
    alert('Demo request submitted! Our team will contact you within 24 hours.');
  };
  
  const handleSeeResults = () => {
    navigate('/how-it-helps');
  };
  
  const handleBackToProblem = () => {
    navigate('/problem');
  };
  const [savedRevenue, setSavedRevenue] = useState(3.2);
  const [accuracyRate, setAccuracyRate] = useState(99.7);
  const [activeDemo, setActiveDemo] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDetectionTime(prev => Math.max(1, prev - Math.random() * 2));
      setSavedRevenue(prev => prev + Math.random() * 0.3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const demoSteps = [
    { title: 'Normal Operations', status: 'success', revenue: '₹52 K/hr', description: 'All systems running smoothly' },
    { title: 'Anomaly Detected', status: 'warning', revenue: '47 sec ago', description: 'Gateway latency spike identified' },
    { title: 'Impact Calculated', status: 'critical', revenue: '-₹42 K/hr', description: 'Revenue impact quantified instantly' },
    { title: 'Team Notified', status: 'primary', revenue: 'Auto-triggered', description: 'Alerts sent with fix recommendations' }
  ];

  useEffect(() => {
    const demoInterval = setInterval(() => {
      setActiveDemo(prev => (prev + 1) % demoSteps.length);
    }, 2500);
    return () => clearInterval(demoInterval);
  }, []);

  return (
    <div className="min-h-screen text-enterprise relative z-10">
      <SharedNavbar />

      {/* Hero Section */}
      <section className="px-6 py-16 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-success/20 text-success border-success/30 mb-6 text-lg px-4 py-2">
              <Shield className="w-5 h-5 mr-2" />
              REAL-TIME REVENUE PROTECTION
            </Badge>
            <h1 className="text-6xl font-bold text-foreground mb-8 leading-tight">
              Instant visibility into
              <span className="text-primary"> revenue impact</span>
            </h1>
            <p className="text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              PulseGrade monitors every transaction, detects anomalies in real-time, and gives you the exact revenue impact 
              <span className="text-primary font-semibold">before your P&L takes a hit</span>.
            </p>
          </div>

          {/* Live Solution Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <Card className="glass p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-success/20 to-transparent"></div>
              <div className="relative z-10">
                <Clock className="w-12 h-12 text-success mx-auto mb-6" />
                <p className="text-4xl font-bold text-success animate-count-up mb-2">
                  {Math.round(detectionTime)} sec
                </p>
                <p className="text-sm text-muted-foreground mb-4">Detection time</p>
                <div className="w-full h-2 bg-success/20 rounded-full">
                  <div className="w-1/4 h-2 bg-success rounded-full animate-pulse"></div>
                </div>
                <p className="text-xs text-success mt-2">
                  vs 23 min industry average
                </p>
              </div>
            </Card>

            <Card className="glass p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
              <div className="relative z-10">
                <Shield className="w-12 h-12 text-primary mx-auto mb-6" />
                <p className="text-4xl font-bold text-primary animate-count-up mb-2">
                  ₹{savedRevenue.toFixed(1)} Cr
                </p>
                <p className="text-sm text-muted-foreground mb-4">Revenue protected today</p>
                <div className="w-full h-2 bg-primary/20 rounded-full">
                  <div className="w-full h-2 bg-primary rounded-full animate-pulse"></div>
                </div>
                <p className="text-xs text-primary mt-2">
                  +₹{(Math.random() * 0.1).toFixed(2)} Cr in last hour
                </p>
              </div>
            </Card>

            <Card className="glass p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-warning/20 to-transparent"></div>
              <div className="relative z-10">
                <Target className="w-12 h-12 text-warning mx-auto mb-6" />
                <p className="text-4xl font-bold text-warning mb-2">{accuracyRate}%</p>
                <p className="text-sm text-muted-foreground mb-4">Accuracy rate</p>
                <div className="w-full h-2 bg-warning/20 rounded-full">
                  <div className="w-full h-2 bg-warning rounded-full"></div>
                </div>
                <p className="text-xs text-warning mt-2">
                  AI-powered precision
                </p>
              </div>
            </Card>

            <Card className="glass p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-success/20 to-transparent"></div>
              <div className="relative z-10">
                <Activity className="w-12 h-12 text-success mx-auto mb-6" />
                <p className="text-4xl font-bold text-success mb-2">24/7</p>
                <p className="text-sm text-muted-foreground mb-4">Monitoring</p>
                <div className="w-full h-2 bg-success/20 rounded-full">
                  <div className="w-full h-2 bg-success rounded-full animate-pulse"></div>
                </div>
                <p className="text-xs text-success mt-2">
                  Never sleeps, always watching
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* How PulseGrade Works */}
      <section className="px-6 py-16 border-t border-border/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-6">How PulseGrade Works</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our AI-powered platform transforms how you detect, analyze, and respond to revenue-impacting incidents.
            </p>
          </div>

          <SolutionArchitecture />

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="glass p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-lg bg-primary/20 flex items-center justify-center mb-6">
                  <Activity className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Real-Time Funnel Monitoring</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Track every step of your customer journey with millisecond precision. Detect drops, spikes, and anomalies 
                  as they happen, not hours later.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-sm text-foreground">Session-level transaction tracking</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-sm text-foreground">Real-time conversion rate monitoring</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-sm text-foreground">Instant drop-off point identification</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-sm text-foreground">Multi-device journey mapping</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="glass p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-success/10 to-transparent"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-lg bg-success/20 flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-success" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Revenue Impact Calculation</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Instantly quantify the financial impact of every issue. Know exactly how much revenue is at risk, 
                  down to the rupee, in real-time.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-sm text-foreground">Real-time P&L impact calculation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-sm text-foreground">Historical trend analysis & forecasting</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-sm text-foreground">Predictive loss modeling</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-sm text-foreground">Customer lifetime value impact</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="glass p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-warning/10 to-transparent"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-lg bg-warning/20 flex items-center justify-center mb-6">
                  <Brain className="w-8 h-8 text-warning" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">AI-Powered Root Cause Analysis</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Our machine learning algorithms pinpoint the exact cause of revenue loss and provide actionable insights, 
                  not just alerts.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-sm text-foreground">Automated issue classification</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-sm text-foreground">Dependency mapping & correlation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-sm text-foreground">Intelligent fix recommendations</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-success" />
                    <span className="text-sm text-foreground">Predictive failure prevention</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Live Demo Section */}
      <section className="px-6 py-16 bg-gradient-to-br from-card/50 to-background border-t border-border/30">
        <div className="max-w-7xl mx-auto">
          <Card className="glass p-12">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-6">See PulseGrade in Action</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Watch how we detect and quantify a payment gateway issue in real-time, 
                preventing millions in revenue loss.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                {demoSteps.map((step, index) => (
                  <div key={index} className={`p-6 rounded-lg border transition-all duration-500 ${
                    index === activeDemo 
                      ? step.status === 'success' ? 'bg-success/10 border-success/30' :
                        step.status === 'warning' ? 'bg-warning/10 border-warning/30' :
                        step.status === 'critical' ? 'bg-destructive/10 border-destructive/30' :
                        'bg-primary/10 border-primary/30'
                      : 'bg-card/50 border-border/50'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-4 h-4 rounded-full transition-all duration-500 ${
                          index === activeDemo 
                            ? step.status === 'success' ? 'bg-success animate-pulse' :
                              step.status === 'warning' ? 'bg-warning animate-pulse' :
                              step.status === 'critical' ? 'bg-destructive animate-pulse' :
                              'bg-primary animate-pulse'
                            : 'bg-muted'
                        }`}></div>
                        <div>
                          <span className={`text-lg font-medium transition-colors duration-500 ${
                            index === activeDemo ? 'text-foreground' : 'text-muted-foreground'
                          }`}>
                            {step.title}
                          </span>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                        </div>
                      </div>
                      <Badge className={`transition-all duration-500 ${
                        index === activeDemo 
                          ? step.status === 'success' ? 'bg-success/20 text-success border-success/30' :
                            step.status === 'warning' ? 'bg-warning/20 text-warning border-warning/30' :
                            step.status === 'critical' ? 'bg-destructive/20 text-destructive border-destructive/30' :
                            'bg-primary/20 text-primary border-primary/30'
                          : 'bg-muted/20 text-muted-foreground border-muted/30'
                      }`}>
                        {step.revenue}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center">
                <div className="text-center">
                  <div className="relative mb-8">
                    <div className="w-48 h-48 rounded-full bg-gradient-to-br from-destructive/20 to-destructive/5 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-5xl font-bold text-destructive mb-2">₹1.8 Cr</div>
                        <div className="text-lg text-muted-foreground">Revenue at risk per hour</div>
                      </div>
                    </div>
                    <div className="absolute inset-0 rounded-full border-4 border-destructive/30 animate-ping"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="text-lg text-success font-semibold">
                      Detected in {Math.round(detectionTime)} seconds
                    </div>
                    <div className="text-sm text-muted-foreground">
                      vs industry average of 23 minutes
                    </div>
                    <div className="text-2xl font-bold text-primary">
                      ₹4.2 Cr saved by early detection
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Technical Capabilities */}
      <section className="px-6 py-16 border-t border-border/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-6">Technical Capabilities</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Built for enterprise scale with the reliability and performance your business demands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="glass p-6 text-center">
              <BarChart3 className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Real-Time Processing</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Process millions of transactions per second with sub-100ms latency
              </p>
              <div className="text-2xl font-bold text-primary">&lt; 100ms</div>
            </Card>

            <Card className="glass p-6 text-center">
              <Shield className="w-12 h-12 text-success mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Enterprise Security</h3>
              <p className="text-sm text-muted-foreground mb-4">
                SOC 2 Type II compliant with end-to-end encryption
              </p>
              <div className="text-2xl font-bold text-success">SOC 2</div>
            </Card>

            <Card className="glass p-6 text-center">
              <Target className="w-12 h-12 text-warning mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">99.99% Uptime</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Guaranteed availability with global redundancy
              </p>
              <div className="text-2xl font-bold text-warning">99.99%</div>
            </Card>

            <Card className="glass p-6 text-center">
              <Users className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Easy Integration</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Deploy in minutes with our simple SDK and APIs
              </p>
              <div className="text-2xl font-bold text-primary">5 min</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-6 py-16 border-t border-border/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">Ready to Transform Your Revenue Protection?</h2>
          <p className="text-xl text-muted-foreground mb-12">
            Join leading e-commerce companies who use PulseGrade to detect revenue issues in seconds, 
            not minutes, and protect millions in potential losses.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow transition-all duration-300 text-lg px-8 py-4"
              onClick={() => navigate('/how-it-helps')}
            >
              See Business Impact <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-primary/30 text-primary hover:bg-primary/10 text-lg px-8 py-4"
            >
              Start Free Trial
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solution;