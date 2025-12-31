import React, { useEffect, useState } from 'react';

// Revenue Loss Animation Chart
export const RevenueLossChart: React.FC<{ lostRevenue: number }> = ({ lostRevenue }) => {
  const [animatedValue, setAnimatedValue] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(lostRevenue);
    }, 500);
    return () => clearTimeout(timer);
  }, [lostRevenue]);
  
  return (
    <div className="relative h-40 bg-gradient-to-br from-destructive/20 to-destructive/5 rounded-lg p-4 overflow-hidden">
      {/* Animated background waves */}
      <div className="absolute inset-0">
        <svg width="100%" height="100%" className="opacity-20">
          <defs>
            <linearGradient id="waveGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(var(--destructive))" stopOpacity="0.8" />
              <stop offset="100%" stopColor="hsl(var(--destructive))" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            d="M0,60 Q25,40 50,60 T100,60 L100,100 L0,100 Z"
            fill="url(#waveGradient)"
            className="animate-pulse"
          />
          <path
            d="M0,80 Q25,60 50,80 T100,80 L100,120 L0,120 Z"
            fill="url(#waveGradient)"
            className="animate-pulse"
            style={{ animationDelay: '1s' }}
          />
        </svg>
      </div>
      
      {/* Revenue counter */}
      <div className="relative z-10 text-center">
        <h3 className="text-lg font-bold text-destructive mb-2">Revenue Lost This Month</h3>
        <div className="text-4xl font-bold text-destructive animate-count-up">
          ₹{animatedValue.toFixed(1)} Cr
        </div>
        <div className="text-sm text-muted-foreground mt-2">
          <span className="animate-pulse">+₹{(Math.random() * 0.5).toFixed(2)} Cr in last minute</span>
        </div>
      </div>
      
      {/* Dripping effect */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
        <div className="w-2 h-8 bg-destructive rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
      </div>
    </div>
  );
};

// Problem Timeline Visualization
export const ProblemTimeline: React.FC = () => {
  const timelineData = [
    { time: '0 min', event: 'Issue starts', status: 'normal', impact: 0 },
    { time: '5 min', event: 'First symptoms', status: 'warning', impact: 0.2 },
    { time: '15 min', event: 'Users affected', status: 'warning', impact: 1.1 },
    { time: '23 min', event: 'Team notified', status: 'critical', impact: 2.8 },
    { time: '35 min', event: 'Investigation starts', status: 'critical', impact: 4.2 },
    { time: '47 min', event: 'Fix deployed', status: 'recovery', impact: 4.7 }
  ];
  
  return (
    <div className="relative">
      <h3 className="text-lg font-bold text-foreground mb-6">Typical Incident Timeline</h3>
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-success via-warning via-destructive to-primary"></div>
        
        {timelineData.map((item, index) => (
          <div key={index} className="relative flex items-center mb-6">
            {/* Timeline dot */}
            <div className={`w-8 h-8 rounded-full border-4 border-background flex items-center justify-center z-10 ${
              item.status === 'normal' ? 'bg-success' :
              item.status === 'warning' ? 'bg-warning' :
              item.status === 'critical' ? 'bg-destructive' : 'bg-primary'
            } ${item.status === 'critical' ? 'animate-pulse' : ''}`}>
              <div className="w-2 h-2 bg-background rounded-full"></div>
            </div>
            
            {/* Content */}
            <div className="ml-6 flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">{item.event}</p>
                  <p className="text-sm text-muted-foreground">{item.time}</p>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${
                    item.impact === 0 ? 'text-success' : 'text-destructive'
                  }`}>
                    {item.impact === 0 ? '₹0' : `-₹${item.impact} Cr`}
                  </p>
                  <p className="text-xs text-muted-foreground">Cumulative loss</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Solution Architecture Diagram
export const SolutionArchitecture: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  
  const steps = [
    { title: 'Data Collection', desc: 'Real-time monitoring', color: 'primary' },
    { title: 'AI Analysis', desc: 'Pattern detection', color: 'warning' },
    { title: 'Impact Calculation', desc: 'Revenue quantification', color: 'destructive' },
    { title: 'Alert & Action', desc: 'Instant notification', color: 'success' }
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % steps.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="bg-card/20 rounded-lg p-6">
      <h3 className="text-lg font-bold text-foreground mb-6 text-center">How PulseGrade Works</h3>
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center flex-1">
            {/* Step circle */}
            <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center transition-all duration-500 ${
              index === activeStep 
                ? `bg-${step.color} border-${step.color} animate-pulse` 
                : 'bg-card border-border'
            }`}>
              <span className={`text-lg font-bold ${
                index === activeStep ? 'text-background' : 'text-muted-foreground'
              }`}>
                {index + 1}
              </span>
            </div>
            
            {/* Arrow */}
            {index < steps.length - 1 && (
              <div className="absolute" style={{ left: `${((index + 1) / steps.length) * 100 - 10}%`, top: '32px' }}>
                <div className={`w-8 h-0.5 transition-all duration-500 ${
                  index < activeStep ? 'bg-primary' : 'bg-border'
                }`}></div>
              </div>
            )}
            
            {/* Labels */}
            <div className="mt-4 text-center">
              <p className={`font-medium transition-colors duration-500 ${
                index === activeStep ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {step.title}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ROI Calculator Visual
export const ROICalculatorVisual: React.FC<{ monthlyRevenue: number; currentDetectionTime: number; incidentsPerMonth: number }> = ({ 
  monthlyRevenue, currentDetectionTime, incidentsPerMonth 
}) => {
  const [animatedSavings, setAnimatedSavings] = useState(0);
  
  // Calculate potential savings
  const potentialSavings = (monthlyRevenue * 0.15 * incidentsPerMonth * (currentDetectionTime / 60)) * 12;
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedSavings(potentialSavings);
    }, 800);
    return () => clearTimeout(timer);
  }, [potentialSavings]);
  
  return (
    <div className="bg-gradient-to-br from-success/20 to-success/5 rounded-lg p-6">
      <h3 className="text-lg font-bold text-foreground mb-6 text-center">Your Potential ROI</h3>
      
      {/* Animated savings counter */}
      <div className="text-center mb-6">
        <div className="text-5xl font-bold text-success animate-count-up">
          ₹{(animatedSavings / 10000000).toFixed(1)} Cr
        </div>
        <p className="text-lg text-muted-foreground">Annual savings potential</p>
      </div>
      
      {/* Visual breakdown */}
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-3 rounded-lg bg-success/10 border border-success/30">
          <div className="text-2xl font-bold text-success">{currentDetectionTime}min</div>
          <div className="text-xs text-muted-foreground">Current detection</div>
        </div>
        <div className="text-center p-3 rounded-lg bg-primary/10 border border-primary/30">
          <div className="text-2xl font-bold text-primary">30sec</div>
          <div className="text-xs text-muted-foreground">With PulseGrade</div>
        </div>
        <div className="text-center p-3 rounded-lg bg-warning/10 border border-warning/30">
          <div className="text-2xl font-bold text-warning">{((currentDetectionTime - 0.5) / currentDetectionTime * 100).toFixed(0)}%</div>
          <div className="text-xs text-muted-foreground">Time saved</div>
        </div>
      </div>
    </div>
  );
};