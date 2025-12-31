import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Clock, DollarSign, Activity, Zap, ArrowRight, Users, Target, BarChart3, PieChart, Brain, Lightbulb, TrendingUp as TrendUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { RevenueChart, FunnelChart, FunnelDonutChart, IncidentBarChart } from '@/components/Charts';
import SharedNavbar from '@/components/SharedNavbar';

// Live KPI data simulation
const useLiveKPIs = () => {
  const [kpis, setKpis] = useState({
    revenueAtRisk: { value: 2.4, delta: 12, trend: 'up' },
    activeIncidents: { value: 3, delta: -25, trend: 'down' },
    worstStage: { value: 'Payments', status: 'degrading' },
    detectionTime: { value: 4, delta: -40, trend: 'down' }
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setKpis(prev => ({
        ...prev,
        revenueAtRisk: {
          ...prev.revenueAtRisk,
          value: prev.revenueAtRisk.value + (Math.random() - 0.5) * 0.2
        }
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return kpis;
};

// Live revenue impact stream
const useRevenueStream = () => {
  const [stream, setStream] = useState([
    { id: 1, issue: 'Checkout submission failures', impact: 0.85, severity: 'critical', time: '2h ago' },
    { id: 2, issue: 'Gateway latency spike', impact: 0.42, severity: 'warning', time: '1h ago' },
    { id: 3, issue: 'Mobile web drop-offs', impact: 0.18, severity: 'success', time: '30m ago' }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStream(prev => prev.map(item => ({
        ...item,
        impact: item.impact + (Math.random() - 0.5) * 0.1
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return stream;
};

const Index = () => {
  const navigate = useNavigate();
  const kpis = useLiveKPIs();
  const revenueStream = useRevenueStream();
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Button handlers
  const handleRequestDemo = () => {
    alert('Demo request submitted! Our team will contact you within 24 hours.');
  };
  
  const handleLogin = () => {
    alert('Login functionality would redirect to authentication page.');
  };
  
  const handleImplementNow = () => {
    alert('Implementation request submitted! Our technical team will contact you immediately.');
  };
  
  const handleLearnMore = () => {
    navigate('/solution');
  };
  const [activeIncidents, setActiveIncidents] = useState([
    { id: 1, type: 'Payment Gateway Timeout', severity: 'critical', duration: '2h 14m', impact: 0.85 },
    { id: 2, type: 'Mobile Checkout Errors', severity: 'warning', duration: '47m', impact: 0.42 },
    { id: 3, type: 'API Rate Limiting', severity: 'medium', duration: '23m', impact: 0.18 }
  ]);
  const [realTimeMetrics, setRealTimeMetrics] = useState({
    transactionsPerSecond: 127,
    activeUsers: 8456,
    conversionRate: 3.42,
    avgOrderValue: 1247
  });
  
  // Funnel data with detailed analytics
  const [funnelData, setFunnelData] = useState([
    { stage: 'Sessions', count: 25000, percentage: 100, dropRate: 0, revenue: 0 },
    { stage: 'Product Views', count: 18000, percentage: 72, dropRate: 28, revenue: 0 },
    { stage: 'Add to Cart', count: 11250, percentage: 45, dropRate: 37.5, revenue: 0 },
    { stage: 'Checkout Started', count: 7000, percentage: 28, dropRate: 37.8, revenue: 0 },
    { stage: 'Payment Initiated', count: 4625, percentage: 18.5, dropRate: 33.9, revenue: 0 },
    { stage: 'Payment Success', count: 3200, percentage: 12.8, dropRate: 30.8, revenue: 8.4 }
  ]);
  
  // Revenue trend data for charts
  const [revenueChartData, setRevenueChartData] = useState([
    { time: '00:00', revenue: 0.52, incidents: 0 },
    { time: '04:00', revenue: 0.45, incidents: 1 },
    { time: '08:00', revenue: 0.78, incidents: 0 },
    { time: '12:00', revenue: 0.95, incidents: 2 },
    { time: '16:00', revenue: 0.89, incidents: 1 },
    { time: '20:00', revenue: 0.67, incidents: 3 },
    { time: 'Now', revenue: 0.58, incidents: 3 }
  ]);
  
  // AI Recommendations with confidence scores
  const [aiRecommendations, setAiRecommendations] = useState([
    {
      id: 1,
      type: 'Critical Action',
      title: 'Switch to backup payment gateway',
      description: 'Primary gateway showing 23% timeout rate. Backup gateway has 99.2% success rate.',
      confidence: 94,
      impact: '+₹52K/day',
      urgency: 'immediate',
      aiReasoning: 'Pattern analysis shows similar timeouts led to 31% revenue loss in past incidents'
    },
    {
      id: 2,
      type: 'Optimization',
      title: 'Enable mobile checkout acceleration',
      description: 'Mobile users showing 47% higher drop-off at payment step vs desktop.',
      confidence: 87,
      impact: '+₹34K/day',
      urgency: 'high',
      aiReasoning: 'ML model predicts 23% conversion improvement with one-click checkout'
    },
    {
      id: 3,
      type: 'Prevention',
      title: 'Scale API rate limits proactively',
      description: 'Traffic pattern suggests rate limit breach in next 2 hours during peak.',
      confidence: 76,
      impact: '+₹18K/day',
      urgency: 'medium',
      aiReasoning: 'Historical data shows 89% correlation between traffic spikes and API failures'
    }
  ]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const metricsInterval = setInterval(() => {
      setRealTimeMetrics(prev => ({
        transactionsPerSecond: prev.transactionsPerSecond + Math.floor(Math.random() * 20 - 10),
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 100 - 50),
        conversionRate: Math.max(0, prev.conversionRate + (Math.random() - 0.5) * 0.1),
        avgOrderValue: prev.avgOrderValue + Math.floor(Math.random() * 200 - 100)
      }));
    }, 2000);
    return () => clearInterval(metricsInterval);
  }, []);

  return (
    <div className="min-h-screen text-enterprise relative z-10">
      <SharedNavbar />

      {/* Live Decision Overview - Above the fold, 100% packed */}
      <section className="px-6 py-8">
        <div className="max-w-full grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-120px)]">
          
          {/* Column 1 - Executive Snapshot */}
          <div className="space-y-6">
            <div className="glass rounded-xl p-6 h-full flex flex-col justify-between">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-4 leading-tight">
                  Decision systems for modern e-commerce
                </h1>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  PulseGrade gives operators real-time visibility into funnel failures, revenue leakage, and incident impact before money is lost.
                </p>
                
                <div className="space-y-4 mb-8">
                  <Button 
                    size="lg" 
                    onClick={handleRequestDemo}
                    className="w-full bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow transition-all duration-300 btn-glow"
                  >
                    Request Demo
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="w-full border-primary/30 text-primary hover:bg-primary/10 interactive"
                    onClick={() => navigate('/solution')}
                  >
                    See how it works <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Live Capabilities</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-primary/20 text-primary border-primary/30 animate-pulse-glow">
                    Real-time funnel health
                  </Badge>
                  <Badge className="bg-success/20 text-success border-success/30">
                    Revenue impact tracking
                  </Badge>
                  <Badge className="bg-warning/20 text-warning border-warning/30">
                    Incident root-cause hints
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2 - Live KPI Strip */}
          <div className="space-y-4">
            {/* Revenue at Risk */}
            <Card className="glass p-6 animate-count-up">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">Revenue at Risk</span>
                <div className="w-2 h-2 rounded-full bg-destructive animate-pulse"></div>
              </div>
              <div className="flex items-end space-x-2">
                <span className="text-3xl font-bold text-foreground">₹{kpis.revenueAtRisk.value.toFixed(1)} Cr</span>
                <div className="flex items-center text-destructive">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">+{kpis.revenueAtRisk.delta}%</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">vs last 24h</p>
            </Card>

            {/* Active Incidents */}
            <Card className="glass p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">Active Incidents</span>
                <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
              </div>
              <div className="flex items-end space-x-2">
                <span className="text-3xl font-bold text-foreground">{kpis.activeIncidents.value}</span>
                <div className="flex items-center text-success">
                  <TrendingDown className="w-4 h-4" />
                  <span className="text-sm font-medium">{kpis.activeIncidents.delta}%</span>
                </div>
              </div>
            </Card>

            {/* Worst Funnel Stage */}
            <Card className="glass p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">Worst Funnel Stage</span>
                <AlertTriangle className="w-4 h-4 text-warning" />
              </div>
              <div className="flex items-end space-x-2">
                <span className="text-2xl font-bold text-foreground">{kpis.worstStage.value}</span>
                <Badge variant="destructive" className="text-xs">Degrading</Badge>
              </div>
            </Card>

            {/* Detection Time */}
            <Card className="glass p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">Avg Detection Time</span>
                <Clock className="w-4 h-4 text-primary" />
              </div>
              <div className="flex items-end space-x-2">
                <span className="text-3xl font-bold text-foreground">{kpis.detectionTime.value} min</span>
                <div className="flex items-center text-success">
                  <TrendingDown className="w-4 h-4" />
                  <span className="text-sm font-medium">{kpis.detectionTime.delta}%</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Column 3 - Live Decision Surface */}
          <div className="space-y-6">
            <Card className="glass p-6 h-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">Live Decision Surface</h2>
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  <span>Live • {currentTime.toLocaleTimeString()}</span>
                </div>
              </div>

              {/* Revenue Impact Stream */}
              <div className="space-y-4 mb-8">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Revenue Impact Stream</h3>
                <div className="space-y-3">
                  {revenueStream.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-card/50 border border-border/50">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{item.issue}</p>
                        <p className="text-xs text-muted-foreground">{item.time}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm font-bold ${
                          item.severity === 'critical' ? 'text-destructive' :
                          item.severity === 'warning' ? 'text-warning' : 'text-success'
                        }`}>
                          ₹{item.impact.toFixed(1)} Cr / day
                        </p>
                        <div className={`w-full h-1 rounded-full mt-1 ${
                          item.severity === 'critical' ? 'bg-destructive' :
                          item.severity === 'warning' ? 'bg-warning' : 'bg-success'
                        }`}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Advanced Funnel Analytics */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Conversion Funnel Analytics</h3>
                  <Badge className="bg-destructive/20 text-destructive border-destructive/30">
                    <AlertTriangle className="w-3 h-3 mr-1" />
                    Payment Issues Detected
                  </Badge>
                </div>
                <FunnelChart data={funnelData} />
                <div className="mt-4 p-3 rounded-lg bg-destructive/10 border border-destructive/30">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-destructive animate-pulse"></div>
                    <span className="text-xs font-medium text-destructive">Critical Drop-off Detected</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Payment step showing 33.9% drop rate vs 18% baseline. Estimated impact: ₹2.1 Cr/day
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Visual Analytics Dashboard */}
      <section className="px-6 py-8 border-t border-border/30">
        <div className="max-w-full">
          <div className="mb-8">
            <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">VISUAL ANALYTICS</p>
            <h2 className="text-3xl font-bold text-foreground mb-2">Real-time charts and funnel breakdown</h2>
            <p className="text-lg text-muted-foreground">Interactive visualizations showing revenue patterns and conversion analytics.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Funnel Donut Chart */}
            <Card className="glass p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-foreground flex items-center">
                  <PieChart className="w-5 h-5 text-primary mr-2" />
                  Funnel Breakdown
                </h3>
                <Badge className="bg-primary/20 text-primary border-primary/30">Live</Badge>
              </div>
              <FunnelDonutChart data={funnelData} />
              <div className="mt-4 space-y-2">
                {funnelData.slice(0, 4).map((stage, i) => (
                  <div key={stage.stage} className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${
                        i === 0 ? 'bg-primary' : i === 1 ? 'bg-success' : i === 2 ? 'bg-warning' : 'bg-destructive'
                      }`}></div>
                      <span className="text-muted-foreground">{stage.stage}</span>
                    </div>
                    <span className="font-bold text-foreground">{stage.percentage.toFixed(1)}%</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Incident Impact Bar Chart */}
            <Card className="glass p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-foreground flex items-center">
                  <BarChart3 className="w-5 h-5 text-warning mr-2" />
                  Incident Impact
                </h3>
                <Badge className="bg-destructive/20 text-destructive border-destructive/30">3 Active</Badge>
              </div>
              <IncidentBarChart data={[
                { type: 'Payment Gateway', impact: 3.1, severity: 'critical' },
                { type: 'Mobile Errors', impact: 1.8, severity: 'warning' },
                { type: 'API Limits', impact: 0.6, severity: 'medium' }
              ]} />
            </Card>

            {/* Real-time Metrics */}
            <Card className="glass p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-foreground flex items-center">
                  <Activity className="w-5 h-5 text-success mr-2" />
                  Live Metrics
                </h3>
                <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
              </div>
              <div className="space-y-4">
                <div className="text-center p-4 rounded-lg bg-primary/10 border border-primary/30">
                  <p className="text-2xl font-bold text-primary animate-count-up">
                    {realTimeMetrics.transactionsPerSecond}
                  </p>
                  <p className="text-xs text-muted-foreground">Transactions/sec</p>
                  <div className="w-full h-2 bg-primary/20 rounded-full mt-2">
                    <div className="w-3/4 h-2 bg-primary rounded-full animate-pulse"></div>
                  </div>
                </div>
                <div className="text-center p-4 rounded-lg bg-success/10 border border-success/30">
                  <p className="text-2xl font-bold text-success animate-count-up">
                    {realTimeMetrics.conversionRate.toFixed(2)}%
                  </p>
                  <p className="text-xs text-muted-foreground">Conversion Rate</p>
                  <div className="w-full h-2 bg-success/20 rounded-full mt-2">
                    <div className="w-1/3 h-2 bg-success rounded-full"></div>
                  </div>
                </div>
                <div className="text-center p-4 rounded-lg bg-warning/10 border border-warning/30">
                  <p className="text-2xl font-bold text-warning animate-count-up">
                    ₹{(realTimeMetrics.avgOrderValue / 1000).toFixed(1)}K
                  </p>
                  <p className="text-xs text-muted-foreground">Avg Order Value</p>
                  <div className="w-full h-2 bg-warning/20 rounded-full mt-2">
                    <div className="w-2/3 h-2 bg-warning rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Executive Summary Dashboard */}
      <section className="px-6 py-8 border-t border-border/30">
        <div className="max-w-full">
          <div className="mb-8">
            <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">EXECUTIVE SUMMARY</p>
            <h2 className="text-3xl font-bold text-foreground mb-2">Revenue leakage detected across critical checkout flows</h2>
            <p className="text-lg text-muted-foreground">Real-time monitoring surfaces revenue risk before it impacts your P&L.</p>
          </div>

          {/* KPI Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            <Card className="glass p-4 text-center">
              <DollarSign className="w-6 h-6 text-destructive mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">₹9.2 Cr</p>
              <p className="text-xs text-muted-foreground">Revenue at risk</p>
              <div className="w-full h-8 mt-2">
                <div className="w-full h-1 bg-destructive/20 rounded-full">
                  <div className="w-3/4 h-1 bg-destructive rounded-full animate-pulse"></div>
                </div>
              </div>
            </Card>

            <Card className="glass p-4 text-center">
              <Activity className="w-6 h-6 text-warning mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">127</p>
              <p className="text-xs text-muted-foreground">Incident velocity</p>
              <div className="w-full h-8 mt-2">
                <div className="w-full h-1 bg-warning/20 rounded-full">
                  <div className="w-2/3 h-1 bg-warning rounded-full"></div>
                </div>
              </div>
            </Card>

            <Card className="glass p-4 text-center">
              <CheckCircle className="w-6 h-6 text-success mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">-15%</p>
              <p className="text-xs text-muted-foreground">Checkout success delta</p>
              <div className="w-full h-8 mt-2">
                <div className="w-full h-1 bg-success/20 rounded-full">
                  <div className="w-1/2 h-1 bg-success rounded-full"></div>
                </div>
              </div>
            </Card>

            <Card className="glass p-4 text-center">
              <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">+23%</p>
              <p className="text-xs text-muted-foreground">Mobile vs desktop impact</p>
              <div className="w-full h-8 mt-2">
                <div className="w-full h-1 bg-primary/20 rounded-full">
                  <div className="w-4/5 h-1 bg-primary rounded-full"></div>
                </div>
              </div>
            </Card>

            <Card className="glass p-4 text-center">
              <Zap className="w-6 h-6 text-warning mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">92%</p>
              <p className="text-xs text-muted-foreground">Payment provider health</p>
              <div className="w-full h-8 mt-2">
                <div className="w-full h-1 bg-success/20 rounded-full">
                  <div className="w-5/6 h-1 bg-success rounded-full"></div>
                </div>
              </div>
            </Card>

            <Card className="glass p-4 text-center">
              <Clock className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">4 min</p>
              <p className="text-xs text-muted-foreground">Avg detection time</p>
              <div className="w-full h-8 mt-2">
                <div className="w-full h-1 bg-primary/20 rounded-full">
                  <div className="w-1/4 h-1 bg-primary rounded-full animate-pulse"></div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Revenue Analytics & AI Recommendations */}
      <section className="px-6 py-8 border-t border-border/30">
        <div className="max-w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Revenue Trend Chart */}
            <Card className="glass p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground flex items-center">
                    <BarChart3 className="w-5 h-5 text-primary mr-2" />
                    Revenue Impact Timeline
                  </h3>
                  <p className="text-sm text-muted-foreground">24-hour revenue correlation with incidents</p>
                </div>
                <Badge className="bg-primary/20 text-primary border-primary/30">
                  Live Data
                </Badge>
              </div>
              <RevenueChart data={revenueChartData} height={200} />
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="text-center p-3 rounded-lg bg-success/10 border border-success/30">
                  <p className="text-lg font-bold text-success">₹36.4 Cr</p>
                  <p className="text-xs text-muted-foreground">Revenue protected today</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-destructive/10 border border-destructive/30">
                  <p className="text-lg font-bold text-destructive">₹4.7 Cr</p>
                  <p className="text-xs text-muted-foreground">Potential loss prevented</p>
                </div>
              </div>
            </Card>

            {/* AI Recommendations */}
            <Card className="glass p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground flex items-center">
                    <Brain className="w-5 h-5 text-warning mr-2" />
                    AI-Powered Recommendations
                  </h3>
                  <p className="text-sm text-muted-foreground">Machine learning insights for revenue optimization</p>
                </div>
                <Badge className="bg-warning/20 text-warning border-warning/30">
                  <Lightbulb className="w-3 h-3 mr-1" />
                  3 Active
                </Badge>
              </div>
              
              <div className="space-y-4">
                {aiRecommendations.map((rec) => (
                  <div key={rec.id} className={`p-4 rounded-lg border ${
                    rec.urgency === 'immediate' ? 'bg-destructive/10 border-destructive/30' :
                    rec.urgency === 'high' ? 'bg-warning/10 border-warning/30' :
                    'bg-primary/10 border-primary/30'
                  }`}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <Badge className={`text-xs ${
                            rec.urgency === 'immediate' ? 'bg-destructive/20 text-destructive border-destructive/30' :
                            rec.urgency === 'high' ? 'bg-warning/20 text-warning border-warning/30' :
                            'bg-primary/20 text-primary border-primary/30'
                          }`}>
                            {rec.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {rec.confidence}% confidence
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-foreground">{rec.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{rec.description}</p>
                      </div>
                      <div className="text-right ml-4">
                        <p className={`text-sm font-bold ${
                          rec.urgency === 'immediate' ? 'text-destructive' :
                          rec.urgency === 'high' ? 'text-warning' : 'text-primary'
                        }`}>
                          {rec.impact}
                        </p>
                      </div>
                    </div>
                    
                    <div className="mt-3 p-2 rounded bg-card/50 border border-border/50">
                      <div className="flex items-center space-x-2 mb-1">
                        <Brain className="w-3 h-3 text-primary" />
                        <span className="text-xs font-medium text-primary">AI Analysis</span>
                      </div>
                      <p className="text-xs text-muted-foreground italic">{rec.aiReasoning}</p>
                    </div>
                    
                    <div className="flex space-x-2 mt-3">
                      <Button size="sm" className={`flex-1 ${
                        rec.urgency === 'immediate' ? 'bg-destructive/20 hover:bg-destructive/30 text-destructive border border-destructive/30' :
                        rec.urgency === 'high' ? 'bg-warning/20 hover:bg-warning/30 text-warning border border-warning/30' :
                        'bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30'
                      }`}>
                        Implement Now
                      </Button>
                      <Button size="sm" variant="outline" className="border-border/50">
                        Learn More
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 rounded-lg bg-success/10 border border-success/30">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-success" />
                  <span className="text-sm font-bold text-success">AI Impact Summary</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Implementing all recommendations could protect an additional <span className="font-bold text-success">₹4.3 Cr/day</span> in revenue.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Real-Time Transaction Monitor */}
      <section className="px-6 py-8 border-t border-border/30">
        <div className="max-w-full">
          <div className="mb-8">
            <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">LIVE TRANSACTION MONITOR</p>
            <h2 className="text-3xl font-bold text-foreground mb-2">Real-time business metrics</h2>
            <p className="text-lg text-muted-foreground">Live view of your e-commerce performance with millisecond precision.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <Card className="glass p-6 text-center">
              <Activity className="w-6 h-6 text-primary mx-auto mb-3" />
              <p className="text-2xl font-bold text-foreground animate-count-up">
                {realTimeMetrics.transactionsPerSecond.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">Transactions/sec</p>
              <div className="w-full h-1 bg-primary/20 rounded-full mt-2">
                <div className="w-3/4 h-1 bg-primary rounded-full animate-pulse"></div>
              </div>
            </Card>

            <Card className="glass p-6 text-center">
              <Users className="w-6 h-6 text-success mx-auto mb-3" />
              <p className="text-2xl font-bold text-foreground animate-count-up">
                {realTimeMetrics.activeUsers.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">Active users</p>
              <div className="w-full h-1 bg-success/20 rounded-full mt-2">
                <div className="w-5/6 h-1 bg-success rounded-full animate-pulse"></div>
              </div>
            </Card>

            <Card className="glass p-6 text-center">
              <Target className="w-6 h-6 text-warning mx-auto mb-3" />
              <p className="text-2xl font-bold text-foreground animate-count-up">
                {realTimeMetrics.conversionRate.toFixed(2)}%
              </p>
              <p className="text-xs text-muted-foreground">Conversion rate</p>
              <div className="w-full h-1 bg-warning/20 rounded-full mt-2">
                <div className="w-1/3 h-1 bg-warning rounded-full"></div>
              </div>
            </Card>

            <Card className="glass p-6 text-center">
              <DollarSign className="w-6 h-6 text-primary mx-auto mb-3" />
              <p className="text-2xl font-bold text-foreground animate-count-up">
                ₹{realTimeMetrics.avgOrderValue.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">Avg order value</p>
              <div className="w-full h-1 bg-primary/20 rounded-full mt-2">
                <div className="w-2/3 h-1 bg-primary rounded-full animate-pulse"></div>
              </div>
            </Card>
          </div>

          {/* Live Incident Feed */}
          <Card className="glass p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-foreground">Live Incident Feed</h3>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-destructive animate-pulse"></div>
                <span>3 Active • Last updated {currentTime.toLocaleTimeString()}</span>
              </div>
            </div>
            <div className="space-y-3">
              {activeIncidents.map((incident) => (
                <div key={incident.id} className={`flex items-center justify-between p-4 rounded-lg border ${
                  incident.severity === 'critical' ? 'bg-destructive/10 border-destructive/30' :
                  incident.severity === 'warning' ? 'bg-warning/10 border-warning/30' :
                  'bg-primary/10 border-primary/30'
                }`}>
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full animate-pulse ${
                      incident.severity === 'critical' ? 'bg-destructive' :
                      incident.severity === 'warning' ? 'bg-warning' : 'bg-primary'
                    }`}></div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{incident.type}</p>
                      <p className="text-xs text-muted-foreground">Duration: {incident.duration}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-bold ${
                      incident.severity === 'critical' ? 'text-destructive' :
                      incident.severity === 'warning' ? 'text-warning' : 'text-primary'
                    }`}>
                      -₹{incident.impact} Cr/hr
                    </p>
                    <Badge className={`text-xs ${
                      incident.severity === 'critical' ? 'bg-destructive/20 text-destructive border-destructive/30' :
                      incident.severity === 'warning' ? 'bg-warning/20 text-warning border-warning/30' :
                      'bg-primary/20 text-primary border-primary/30'
                    }`}>
                      {incident.severity.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Root Cause + Actionable Intelligence */}
      <section className="px-6 py-8 border-t border-border/30">
        <div className="max-w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Root Causes */}
          <Card className="glass p-6">
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center">
              <AlertTriangle className="w-5 h-5 text-warning mr-2" />
              Root Causes
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-destructive/10 border border-destructive/30">
                <span className="text-sm font-medium text-foreground">Payment gateway timeout spike</span>
                <Badge variant="destructive">Critical</Badge>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg bg-warning/10 border border-warning/30">
                <span className="text-sm font-medium text-foreground">Mobile retry failures</span>
                <Badge className="bg-warning/20 text-warning border-warning/30">High</Badge>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg bg-primary/10 border border-primary/30">
                <span className="text-sm font-medium text-foreground">Downstream latency amplification</span>
                <Badge className="bg-primary/20 text-primary border-primary/30">Medium</Badge>
              </div>
            </div>
          </Card>

          {/* Recommended Actions */}
          <Card className="glass p-6">
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center">
              <CheckCircle className="w-5 h-5 text-success mr-2" />
              Recommended Actions
            </h3>
            <div className="space-y-4">
              <Button 
                onClick={() => alert('Payment fallback switched! Backup gateway is now active.')}
                className="w-full justify-start bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30 interactive"
              >
                <Zap className="w-4 h-4 mr-2" />
                Switch payment fallback
              </Button>
              <Button 
                onClick={() => alert('Checkout degradation alert triggered! Team has been notified.')}
                className="w-full justify-start bg-warning/20 hover:bg-warning/30 text-warning border border-warning/30 interactive"
              >
                <AlertTriangle className="w-4 h-4 mr-2" />
                Trigger checkout degradation alert
              </Button>
              <Button 
                onClick={() => alert('Payments team notified! Incident escalated to senior engineers.')}
                className="w-full justify-start bg-success/20 hover:bg-success/30 text-success border border-success/30 interactive"
              >
                <Activity className="w-4 h-4 mr-2" />
                Notify payments team
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
