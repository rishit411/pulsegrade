import React, { useEffect, useState } from 'react';

interface ChartProps {
  data: Array<{ time: string; revenue: number; incidents: number }>;
  height?: number;
}

export const RevenueChart: React.FC<ChartProps> = ({ data, height = 200 }) => {
  const [animatedData, setAnimatedData] = useState(data.map(d => ({ ...d, revenue: 0 })));
  const maxRevenue = Math.max(...data.map(d => d.revenue));
  const maxIncidents = Math.max(...data.map(d => d.incidents));
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedData(data);
    }, 300);
    return () => clearTimeout(timer);
  }, [data]);
  
  return (
    <div className="relative bg-card/20 rounded-lg p-4" style={{ height: height + 60 }}>
      {/* Chart Title */}
      <div className="mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <span className="text-xs text-muted-foreground">Revenue (₹ Cr)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-destructive"></div>
              <span className="text-xs text-muted-foreground">Incidents</span>
            </div>
          </div>
          <div className="text-xs text-muted-foreground">Last 24 hours</div>
        </div>
      </div>
      
      <svg width="100%" height={height} className="overflow-visible">
        {/* Grid lines */}
        {[0, 0.2, 0.4, 0.6, 0.8, 1].map((ratio) => (
          <g key={ratio}>
            <line
              x1="0"
              y1={height * ratio}
              x2="100%"
              y2={height * ratio}
              stroke="hsl(var(--border))"
              strokeWidth="1"
              opacity="0.2"
              strokeDasharray="2,2"
            />
            <text
              x="-5"
              y={height * ratio + 4}
              fontSize="10"
              fill="hsl(var(--muted-foreground))"
              textAnchor="end"
            >
              ₹{((1 - ratio) * maxRevenue).toFixed(1)}
            </text>
          </g>
        ))}
        
        {/* Revenue area fill */}
        <defs>
          <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        
        <polygon
          fill="url(#revenueGradient)"
          points={`0,${height} ${animatedData.map((d, i) => 
            `${(i / (animatedData.length - 1)) * 100}%,${height - (d.revenue / maxRevenue) * height * 0.9}`
          ).join(' ')} 100%,${height}`}
          className="transition-all duration-1000 ease-out"
        />
        
        {/* Revenue line */}
        <polyline
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="3"
          points={animatedData.map((d, i) => 
            `${(i / (animatedData.length - 1)) * 100}%,${height - (d.revenue / maxRevenue) * height * 0.9}`
          ).join(' ')}
          className="transition-all duration-1000 ease-out"
        />
        
        {/* Revenue points */}
        {animatedData.map((d, i) => (
          <g key={i}>
            <circle
              cx={`${(i / (animatedData.length - 1)) * 100}%`}
              cy={height - (d.revenue / maxRevenue) * height * 0.9}
              r="5"
              fill="hsl(var(--background))"
              stroke="hsl(var(--primary))"
              strokeWidth="3"
              className="transition-all duration-1000 ease-out"
            />
            <circle
              cx={`${(i / (animatedData.length - 1)) * 100}%`}
              cy={height - (d.revenue / maxRevenue) * height * 0.9}
              r="8"
              fill="hsl(var(--primary))"
              opacity="0.3"
              className="animate-ping"
            />
          </g>
        ))}
        
        {/* Incident markers */}
        {animatedData.map((d, i) => 
          d.incidents > 0 ? (
            <g key={`incident-${i}`}>
              <circle
                cx={`${(i / (animatedData.length - 1)) * 100}%`}
                cy={20}
                r="8"
                fill="hsl(var(--destructive))"
                opacity="0.8"
                className="animate-pulse"
              />
              <text
                x={`${(i / (animatedData.length - 1)) * 100}%`}
                y={25}
                fontSize="10"
                fill="white"
                textAnchor="middle"
                fontWeight="bold"
              >
                {d.incidents}
              </text>
            </g>
          ) : null
        )}
      </svg>
      
      {/* X-axis labels */}
      <div className="flex justify-between mt-2 px-2">
        {data.map((d, i) => (
          <span key={i} className="text-xs text-muted-foreground">{d.time}</span>
        ))}
      </div>
    </div>
  );
};

// Donut Chart for Funnel Breakdown
export const FunnelDonutChart: React.FC<{ data: Array<{ stage: string; count: number; percentage: number }> }> = ({ data }) => {
  const [animatedAngles, setAnimatedAngles] = useState(data.map(() => 0));
  const radius = 80;
  const centerX = 100;
  const centerY = 100;
  
  useEffect(() => {
    const timer = setTimeout(() => {
      let currentAngle = 0;
      const angles = data.map(d => {
        const angle = (d.percentage / 100) * 360;
        currentAngle += angle;
        return currentAngle;
      });
      setAnimatedAngles(angles);
    }, 500);
    return () => clearTimeout(timer);
  }, [data]);
  
  const colors = ['hsl(var(--primary))', 'hsl(var(--success))', 'hsl(var(--warning))', 'hsl(var(--destructive))', 'hsl(var(--muted))'];
  
  return (
    <div className="flex items-center justify-center">
      <svg width="200" height="200" className="overflow-visible">
        <defs>
          {colors.map((color, i) => (
            <linearGradient key={i} id={`gradient-${i}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="1" />
              <stop offset="100%" stopColor={color} stopOpacity="0.6" />
            </linearGradient>
          ))}
        </defs>
        
        {data.map((segment, i) => {
          const startAngle = i === 0 ? 0 : animatedAngles[i - 1];
          const endAngle = animatedAngles[i];
          const largeArcFlag = (endAngle - startAngle) > 180 ? 1 : 0;
          
          const startX = centerX + radius * Math.cos((startAngle - 90) * Math.PI / 180);
          const startY = centerY + radius * Math.sin((startAngle - 90) * Math.PI / 180);
          const endX = centerX + radius * Math.cos((endAngle - 90) * Math.PI / 180);
          const endY = centerY + radius * Math.sin((endAngle - 90) * Math.PI / 180);
          
          return (
            <g key={i}>
              <path
                d={`M ${centerX} ${centerY} L ${startX} ${startY} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY} Z`}
                fill={`url(#gradient-${i % colors.length})`}
                stroke="hsl(var(--background))"
                strokeWidth="2"
                className="transition-all duration-1000 ease-out hover:opacity-80 cursor-pointer"
              />
              
              {/* Labels */}
              {segment.percentage > 5 && (
                <text
                  x={centerX + (radius * 0.7) * Math.cos(((startAngle + endAngle) / 2 - 90) * Math.PI / 180)}
                  y={centerY + (radius * 0.7) * Math.sin(((startAngle + endAngle) / 2 - 90) * Math.PI / 180)}
                  fontSize="12"
                  fill="white"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  {segment.percentage.toFixed(0)}%
                </text>
              )}
            </g>
          );
        })}
        
        {/* Center circle */}
        <circle
          cx={centerX}
          cy={centerY}
          r="30"
          fill="hsl(var(--background))"
          stroke="hsl(var(--border))"
          strokeWidth="2"
        />
        <text
          x={centerX}
          y={centerY - 5}
          fontSize="14"
          fill="hsl(var(--foreground))"
          textAnchor="middle"
          fontWeight="bold"
        >
          Funnel
        </text>
        <text
          x={centerX}
          y={centerY + 10}
          fontSize="10"
          fill="hsl(var(--muted-foreground))"
          textAnchor="middle"
        >
          Analysis
        </text>
      </svg>
    </div>
  );
};

// Bar Chart for Incident Impact
export const IncidentBarChart: React.FC<{ data: Array<{ type: string; impact: number; severity: string }> }> = ({ data }) => {
  const [animatedHeights, setAnimatedHeights] = useState(data.map(() => 0));
  const maxImpact = Math.max(...data.map(d => d.impact));
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedHeights(data.map(d => (d.impact / maxImpact) * 100));
    }, 400);
    return () => clearTimeout(timer);
  }, [data, maxImpact]);
  
  return (
    <div className="bg-card/20 rounded-lg p-4">
      <h4 className="text-sm font-bold text-foreground mb-4">Incident Impact Analysis</h4>
      <div className="flex items-end justify-between space-x-2" style={{ height: '150px' }}>
        {data.map((item, i) => (
          <div key={i} className="flex flex-col items-center flex-1">
            <div className="relative w-full flex items-end justify-center" style={{ height: '120px' }}>
              <div
                className={`w-full rounded-t-lg transition-all duration-1000 ease-out ${
                  item.severity === 'critical' ? 'bg-gradient-to-t from-destructive to-destructive/70' :
                  item.severity === 'warning' ? 'bg-gradient-to-t from-warning to-warning/70' :
                  'bg-gradient-to-t from-primary to-primary/70'
                } hover:opacity-80 cursor-pointer`}
                style={{ height: `${animatedHeights[i]}%` }}
              >
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                  <span className="text-xs font-bold text-foreground bg-background/80 px-1 rounded">
                    ₹{item.impact.toFixed(1)}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-2 text-center">
              <p className="text-xs font-medium text-foreground">{item.type}</p>
              <div className={`w-2 h-2 rounded-full mx-auto mt-1 ${
                item.severity === 'critical' ? 'bg-destructive animate-pulse' :
                item.severity === 'warning' ? 'bg-warning' : 'bg-primary'
              }`}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

interface FunnelChartProps {
  data: Array<{ stage: string; count: number; percentage: number; dropRate: number }>;
}

export const FunnelChart: React.FC<FunnelChartProps> = ({ data }) => {
  const [animatedWidths, setAnimatedWidths] = useState(data.map(() => 0));
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedWidths(data.map(d => d.percentage));
    }, 600);
    return () => clearTimeout(timer);
  }, [data]);
  
  return (
    <div className="space-y-4">
      {data.map((stage, index) => {
        const width = animatedWidths[index];
        const isProblematic = stage.dropRate > 30;
        
        return (
          <div key={stage.stage} className="relative">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">{stage.stage}</span>
              <div className="flex items-center space-x-3">
                <span className="text-sm font-bold text-foreground">
                  {stage.count.toLocaleString()}
                </span>
                <span className={`text-sm font-bold px-2 py-1 rounded ${
                  isProblematic ? 'bg-destructive/20 text-destructive' : 'bg-success/20 text-success'
                }`}>
                  {stage.percentage.toFixed(1)}%
                </span>
              </div>
            </div>
            
            <div className="relative h-10 bg-card/30 rounded-lg overflow-hidden border border-border/50">
              <div 
                className={`h-full transition-all duration-1000 ease-out relative ${
                  isProblematic 
                    ? 'bg-gradient-to-r from-destructive via-destructive/80 to-destructive/60' 
                    : index === 0 
                    ? 'bg-gradient-to-r from-primary via-primary/80 to-primary/60'
                    : 'bg-gradient-to-r from-success via-success/80 to-success/60'
                } ${isProblematic ? 'animate-pulse' : ''}`}
                style={{ width: `${width}%` }}
              >
                {/* Animated flow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-stream"></div>
              </div>
              
              {stage.dropRate > 0 && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <span className="text-xs font-bold text-destructive bg-background/80 px-1 rounded">
                    -{stage.dropRate.toFixed(1)}%
                  </span>
                </div>
              )}
            </div>
            
            {index < data.length - 1 && (
              <div className="flex justify-center mt-3">
                <div className="w-px h-6 bg-gradient-to-b from-border to-transparent animate-flow"></div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};