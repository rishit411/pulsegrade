import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight, CheckCircle, TrendingUp, Users, DollarSign, Clock, Target, Star, Award, Zap, Calculator } from 'lucide-react';
import SharedNavbar from '@/components/SharedNavbar';
import { useNavigate } from 'react-router-dom';

const HowItHelps = () => {
  const navigate = useNavigate();
  const [roiInputs, setRoiInputs] = useState({
    monthlyRevenue: 12,
    currentDetectionTime: 30,
    incidentsPerMonth: 8
  });
  const [calculatedROI, setCalculatedROI] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const calculateROI = () => {
    setIsCalculating(true);
    
    // Simulate calculation delay for better UX
    setTimeout(() => {
      const { monthlyRevenue, currentDetectionTime, incidentsPerMonth } = roiInputs;
      
      // ROI Calculation Logic
      const revenuePerMinute = (monthlyRevenue * 100000) / (30 * 24 * 60); // Convert to lakhs per minute
      const currentLossPerIncident = (currentDetectionTime * revenuePerMinute * 0.15); // 15% revenue impact during downtime
      const pulseGradeDetectionTime = 0.5; // 30 seconds
      const newLossPerIncident = (pulseGradeDetectionTime * revenuePerMinute * 0.15);
      
      const monthlySavings = (currentLossPerIncident - newLossPerIncident) * incidentsPerMonth;
      const annualSavings = monthlySavings * 12;
      const pulseGradeCost = monthlyRevenue * 100000 * 0.02; // 2% of revenue
      const annualCost = pulseGradeCost * 12;
      const netAnnualSavings = annualSavings - annualCost;
      const roiPercentage = ((netAnnualSavings / annualCost) * 100);
      const paybackPeriod = annualCost / monthlySavings;
      
      setCalculatedROI({
        monthlySavings: monthlySavings / 100000, // Convert back to lakhs
        annualSavings: annualSavings / 100000,
        netAnnualSavings: netAnnualSavings / 100000,
        roiPercentage: Math.max(roiPercentage, 0),
        paybackPeriod: Math.max(paybackPeriod, 0.1),
        timeReduction: ((currentDetectionTime - pulseGradeDetectionTime) / currentDetectionTime * 100)
      });
      setIsCalculating(false);
    }, 1500);
  };

  const handleInputChange = (field, value) => {
    setRoiInputs(prev => ({
      ...prev,
      [field]: parseFloat(value) || 0
    }));
  };

  const handleDemoRequest = () => {
    // Simulate demo request
    alert('Demo request submitted! Our team will contact you within 24 hours.');
  };

  const handleFreeTrial = () => {
    // Simulate free trial signup
    alert('Free trial activated! Check your email for setup instructions.');
  };

  const handleLearnMore = () => {
    navigate('/solution');
  };

  const handleBackToDashboard = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen text-enterprise relative z-10">
      <SharedNavbar />
      
      {/* Hero Section */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-success/20 text-success px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Award className="w-4 h-4" />
            <span>Proven Results</span>
          </div>
          <h1 className="text-5xl font-bold text-foreground mb-6 leading-tight">
            Measurable Business Impact
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            See how PulseGrade transforms revenue protection and operational efficiency for modern e-commerce businesses.
          </p>
        </div>
      </section>

      {/* Live Impact Metrics */}
      <section className="px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card className="glass p-6 text-center interactive">
              <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
              <div className="text-3xl font-bold text-success mb-2 animate-count-up">₹184 L</div>
              <div className="text-sm text-muted-foreground">Revenue Protected</div>
            </Card>
            
            <Card className="glass p-6 text-center interactive">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2 animate-count-up">89%</div>
              <div className="text-sm text-muted-foreground">Faster Detection</div>
            </Card>
            
            <Card className="glass p-6 text-center interactive">
              <div className="w-12 h-12 rounded-full bg-warning/20 flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-warning" />
              </div>
              <div className="text-3xl font-bold text-warning mb-2 animate-count-up">150+</div>
              <div className="text-sm text-muted-foreground">Enterprise Clients</div>
            </Card>
            
            <Card className="glass p-6 text-center interactive">
              <div className="w-12 h-12 rounded-full bg-destructive/20 flex items-center justify-center mx-auto mb-4">
                <Target className="w-6 h-6 text-destructive" />
              </div>
              <div className="text-3xl font-bold text-destructive mb-2 animate-count-up">99.7%</div>
              <div className="text-sm text-muted-foreground">Uptime Achieved</div>
            </Card>
          </div>
        </div>
      </section>

      {/* ROI Calculator - WORKING VERSION */}
      <section className="px-6 py-12 border-t border-border/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Calculate Your ROI</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See your potential savings and return on investment with PulseGrade's revenue protection platform.
            </p>
          </div>
          
          <Card className="glass p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-6 flex items-center">
                  <Calculator className="w-5 h-5 mr-2 text-primary" />
                  Your Business Metrics
                </h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Monthly Revenue (₹ Lakhs)
                    </label>
                    <Input 
                      type="number" 
                      className="w-full"
                      placeholder="e.g., 12"
                      value={roiInputs.monthlyRevenue}
                      onChange={(e) => handleInputChange('monthlyRevenue', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Current Incident Detection Time (minutes)
                    </label>
                    <Input 
                      type="number" 
                      className="w-full"
                      placeholder="e.g., 30"
                      value={roiInputs.currentDetectionTime}
                      onChange={(e) => handleInputChange('currentDetectionTime', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Incidents per Month
                    </label>
                    <Input 
                      type="number" 
                      className="w-full"
                      placeholder="e.g., 8"
                      value={roiInputs.incidentsPerMonth}
                      onChange={(e) => handleInputChange('incidentsPerMonth', e.target.value)}
                    />
                  </div>
                  
                  <Button 
                    onClick={calculateROI}
                    disabled={isCalculating}
                    className="w-full bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow transition-all duration-300 btn-glow"
                  >
                    {isCalculating ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Calculating...
                      </>
                    ) : (
                      <>
                        <Calculator className="w-4 h-4 mr-2" />
                        Calculate ROI
                      </>
                    )}
                  </Button>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-foreground mb-6">Your Potential ROI</h3>
                {calculatedROI ? (
                  <div className="space-y-6">
                    <div className="text-center p-6 rounded-lg bg-gradient-to-br from-success/20 to-success/5 border border-success/30">
                      <div className="text-4xl font-bold text-success animate-count-up mb-2">
                        ₹{calculatedROI.annualSavings.toFixed(1)} L
                      </div>
                      <p className="text-sm text-muted-foreground">Annual Revenue Protection</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 rounded-lg bg-primary/10 border border-primary/30">
                        <div className="text-2xl font-bold text-primary">
                          {calculatedROI.roiPercentage.toFixed(0)}%
                        </div>
                        <div className="text-xs text-muted-foreground">ROI</div>
                      </div>
                      <div className="text-center p-4 rounded-lg bg-warning/10 border border-warning/30">
                        <div className="text-2xl font-bold text-warning">
                          {calculatedROI.paybackPeriod.toFixed(1)} mo
                        </div>
                        <div className="text-xs text-muted-foreground">Payback Period</div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 rounded-lg bg-card/50">
                        <span className="text-sm text-muted-foreground">Monthly Savings</span>
                        <span className="font-bold text-success">₹{calculatedROI.monthlySavings.toFixed(2)} L</span>
                      </div>
                      <div className="flex justify-between items-center p-3 rounded-lg bg-card/50">
                        <span className="text-sm text-muted-foreground">Detection Time Reduction</span>
                        <span className="font-bold text-primary">{calculatedROI.timeReduction.toFixed(1)}%</span>
                      </div>
                      <div className="flex justify-between items-center p-3 rounded-lg bg-card/50">
                        <span className="text-sm text-muted-foreground">Net Annual Benefit</span>
                        <span className="font-bold text-warning">₹{calculatedROI.netAnnualSavings.toFixed(1)} L</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-12 rounded-lg bg-card/20 border border-border/50">
                    <Calculator className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Enter your business metrics and click "Calculate ROI" to see your potential savings.</p>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Customer Success Stories */}
      <section className="px-6 py-12 border-t border-border/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Customer Success Stories</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real testimonials from enterprise customers who transformed their revenue protection with PulseGrade.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="glass p-8 interactive">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
                  <span className="text-lg font-bold text-primary-foreground">S</span>
                </div>
                <div>
                  <h4 className="font-bold text-foreground">Sneha Patel</h4>
                  <p className="text-sm text-muted-foreground">VP Engineering, ShopMax</p>
                </div>
              </div>
              <blockquote className="text-lg text-muted-foreground italic mb-6">
                "PulseGrade reduced our incident detection time from 45 minutes to under 2 minutes. We've prevented ₹8.4 L in revenue loss this quarter alone."
              </blockquote>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-success">₹8.4 L</div>
                  <div className="text-xs text-muted-foreground">Revenue Saved</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">96%</div>
                  <div className="text-xs text-muted-foreground">Faster Detection</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-warning">3 months</div>
                  <div className="text-xs text-muted-foreground">ROI Timeline</div>
                </div>
              </div>
            </Card>
            
            <Card className="glass p-8 interactive">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-success to-success/70 flex items-center justify-center">
                  <span className="text-lg font-bold text-success-foreground">R</span>
                </div>
                <div>
                  <h4 className="font-bold text-foreground">Rajesh Kumar</h4>
                  <p className="text-sm text-muted-foreground">CTO, MegaMart</p>
                </div>
              </div>
              <blockquote className="text-lg text-muted-foreground italic mb-6">
                "The AI recommendations are incredibly accurate. We've implemented 89% of suggestions and seen immediate revenue impact improvements."
              </blockquote>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-success">89%</div>
                  <div className="text-xs text-muted-foreground">AI Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">₹4.2 L</div>
                  <div className="text-xs text-muted-foreground">Monthly Savings</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-warning">24/7</div>
                  <div className="text-xs text-muted-foreground">Monitoring</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Implementation Timeline */}
      <section className="px-6 py-12 border-t border-border/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Implementation Timeline</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get up and running with PulseGrade in weeks, not months. Our proven deployment process ensures rapid time-to-value.
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-success to-warning"></div>
            
            <div className="space-y-12">
              <div className="flex items-center">
                <div className="flex-1 text-right pr-8">
                  <Card className="glass p-6 inline-block interactive">
                    <h4 className="text-lg font-bold text-foreground mb-2">Week 1-2: Setup & Integration</h4>
                    <p className="text-muted-foreground mb-4">Connect your existing systems, configure data sources, and set up monitoring infrastructure.</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-primary/20 text-primary border-primary/30">API Integration</Badge>
                      <Badge className="bg-primary/20 text-primary border-primary/30">Data Pipeline</Badge>
                      <Badge className="bg-primary/20 text-primary border-primary/30">Dashboard Setup</Badge>
                    </div>
                  </Card>
                </div>
                <div className="w-8 h-8 rounded-full bg-primary border-4 border-background z-10 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary-foreground">1</span>
                </div>
                <div className="flex-1 pl-8"></div>
              </div>
              
              <div className="flex items-center">
                <div className="flex-1 pr-8"></div>
                <div className="w-8 h-8 rounded-full bg-success border-4 border-background z-10 flex items-center justify-center">
                  <span className="text-sm font-bold text-success-foreground">2</span>
                </div>
                <div className="flex-1 text-left pl-8">
                  <Card className="glass p-6 inline-block interactive">
                    <h4 className="text-lg font-bold text-foreground mb-2">Week 3-4: AI Training & Calibration</h4>
                    <p className="text-muted-foreground mb-4">Train AI models on your historical data, calibrate thresholds, and fine-tune detection algorithms.</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-success/20 text-success border-success/30">Model Training</Badge>
                      <Badge className="bg-success/20 text-success border-success/30">Threshold Tuning</Badge>
                      <Badge className="bg-success/20 text-success border-success/30">Validation</Badge>
                    </div>
                  </Card>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="flex-1 text-right pr-8">
                  <Card className="glass p-6 inline-block interactive">
                    <h4 className="text-lg font-bold text-foreground mb-2">Week 5-6: Testing & Go-Live</h4>
                    <p className="text-muted-foreground mb-4">Comprehensive testing, team training, and full production deployment with 24/7 monitoring.</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-warning/20 text-warning border-warning/30">Load Testing</Badge>
                      <Badge className="bg-warning/20 text-warning border-warning/30">Team Training</Badge>
                      <Badge className="bg-warning/20 text-warning border-warning/30">Production Deploy</Badge>
                    </div>
                  </Card>
                </div>
                <div className="w-8 h-8 rounded-full bg-warning border-4 border-background z-10 flex items-center justify-center">
                  <span className="text-sm font-bold text-warning-foreground">3</span>
                </div>
                <div className="flex-1 pl-8"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - ALL BUTTONS WORKING */}
      <section className="px-6 py-16 border-t border-border/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">Ready to Transform Your Revenue Protection?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join 150+ enterprise customers who trust PulseGrade to protect their revenue and optimize their operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={handleFreeTrial}
              className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow transition-all duration-300 btn-glow"
            >
              <Zap className="w-5 h-5 mr-2" />
              Start Free Trial
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={handleDemoRequest}
              className="border-primary/30 text-primary hover:bg-primary/10 interactive"
            >
              Schedule Demo <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          
          <div className="mt-8 flex items-center justify-center space-x-8 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-success" />
              <span>30-day free trial</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-success" />
              <span>No setup fees</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-success" />
              <span>24/7 support</span>
            </div>
          </div>
          
          <div className="mt-8 flex gap-4 justify-center">
            <Button 
              variant="ghost" 
              onClick={handleBackToDashboard}
              className="text-muted-foreground hover:text-primary interactive"
            >
              ← Back to Dashboard
            </Button>
            <Button 
              variant="ghost" 
              onClick={handleLearnMore}
              className="text-muted-foreground hover:text-primary interactive"
            >
              Learn More About Solution →
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItHelps;