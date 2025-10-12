import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  Calculator,
  Target,
  Activity,
  PieChart as PieChartIcon,
  BarChart3,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

// Mock analytics data
const performanceData = [
  { period: "1W", pnl: 12500, return: 2.3, sharpe: 1.8 },
  { period: "1M", pnl: 45600, return: 8.7, sharpe: 2.1 },
  { period: "3M", pnl: 127400, return: 24.2, sharpe: 1.9 },
  { period: "6M", pnl: 234800, return: 38.5, sharpe: 2.3 },
  { period: "YTD", pnl: 387600, return: 51.2, sharpe: 2.5 },
];

const riskMetrics = [
  { metric: "VALUE AT RISK (95%)", value: "$2.1M", status: "normal" },
  { metric: "EXPECTED SHORTFALL", value: "$3.8M", status: "warning" },
  { metric: "BETA", value: "1.23", status: "normal" },
  { metric: "CORRELATION", value: "0.87", status: "normal" },
  { metric: "VOLATILITY", value: "18.5%", status: "elevated" },
];

const sectorAllocation = [
  { name: "TECHNOLOGY", value: 35.2, color: "hsl(var(--primary))" },
  { name: "FINANCIALS", value: 22.8, color: "hsl(var(--success))" },
  { name: "HEALTHCARE", value: 18.4, color: "hsl(var(--accent))" },
  { name: "INDUSTRIALS", value: 12.6, color: "hsl(var(--warning))" },
  { name: "ENERGY", value: 7.3, color: "hsl(var(--destructive))" },
  { name: "OTHER", value: 3.7, color: "hsl(var(--muted))" },
];

const tradingActivity = [
  { time: "09:30", trades: 45, volume: 2.4, pnl: 12500 },
  { time: "10:00", trades: 38, volume: 1.8, pnl: 8300 },
  { time: "10:30", trades: 52, volume: 3.1, pnl: 15600 },
  { time: "11:00", trades: 41, volume: 2.2, pnl: 9800 },
  { time: "11:30", trades: 47, volume: 2.7, pnl: 11200 },
  { time: "12:00", trades: 33, volume: 1.9, pnl: 7400 },
];

const chartConfig = {
  pnl: {
    label: "P&L",
    color: "hsl(var(--primary))",
  },
  trades: {
    label: "Trades",
    color: "hsl(var(--success))",
  },
  volume: {
    label: "Volume (M)",
    color: "hsl(var(--accent))",
  },
};

export function AnalyticsPanel() {
  const [activeTab, setActiveTab] = useState("performance");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Performance Metrics */}
      <Card className="shadow-professional bg-chart">
        <CardHeader className="pb-3">
          <CardTitle className="professional-header flex items-center">
            <Calculator className="w-5 h-5 mr-2" />
            PERFORMANCE ANALYTICS
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {performanceData.map((item) => (
            <div key={item.period} className="flex items-center justify-between py-2 border-b border-border/50">
              <div className="financial-data">{item.period}</div>
              <div className="flex items-center space-x-4">
                <div className={`text-sm ${item.pnl >= 0 ? 'text-success' : 'text-destructive'}`}>
                  ${(item.pnl / 1000).toFixed(1)}K
                </div>
                <div className="text-sm text-muted-foreground">
                  {item.return.toFixed(1)}%
                </div>
                <div className="text-sm text-primary">
                  {item.sharpe.toFixed(1)}
                </div>
              </div>
            </div>
          ))}
          
          <div className="mt-4 pt-4 border-t border-border">
            <ChartContainer config={chartConfig} className="h-[200px] w-full">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="period" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line 
                  type="monotone" 
                  dataKey="return" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))", strokeWidth: 2 }}
                />
              </LineChart>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>

      {/* Risk Metrics */}
      <Card className="shadow-professional bg-chart">
        <CardHeader className="pb-3">
          <CardTitle className="professional-header flex items-center">
            <Target className="w-5 h-5 mr-2" />
            RISK ANALYTICS
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {riskMetrics.map((item, index) => (
            <div key={index} className="flex items-center justify-between py-3 border-b border-border/50">
              <div className="space-y-1">
                <div className="financial-data text-xs">{item.metric}</div>
                <div className="trading-value text-sm">{item.value}</div>
              </div>
              <div>
                {item.status === 'normal' && (
                  <Badge variant="secondary" className="bg-success/20 text-success">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    NORMAL
                  </Badge>
                )}
                {item.status === 'warning' && (
                  <Badge variant="secondary" className="bg-warning/20 text-warning">
                    <AlertTriangle className="w-3 h-3 mr-1" />
                    WARNING
                  </Badge>
                )}
                {item.status === 'elevated' && (
                  <Badge variant="secondary" className="bg-destructive/20 text-destructive">
                    <AlertTriangle className="w-3 h-3 mr-1" />
                    ELEVATED
                  </Badge>
                )}
              </div>
            </div>
          ))}
          
          <div className="mt-4 pt-4 border-t border-border">
            <div className="financial-data text-xs mb-3">PORTFOLIO COMPOSITION</div>
            <ChartContainer config={chartConfig} className="h-[150px] w-full">
              <PieChart>
                <Pie
                  data={sectorAllocation}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {sectorAllocation.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>

      {/* Trading Activity */}
      <Card className="shadow-professional bg-chart">
        <CardHeader className="pb-3">
          <CardTitle className="professional-header flex items-center">
            <Activity className="w-5 h-5 mr-2" />
            TRADING ACTIVITY
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="volume" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="volume">VOLUME</TabsTrigger>
              <TabsTrigger value="pnl">P&L</TabsTrigger>
            </TabsList>
            
            <TabsContent value="volume">
              <ChartContainer config={chartConfig} className="h-[200px] w-full">
                <BarChart data={tradingActivity}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="time" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="volume" fill="hsl(var(--accent))" />
                </BarChart>
              </ChartContainer>
            </TabsContent>
            
            <TabsContent value="pnl">
              <ChartContainer config={chartConfig} className="h-[200px] w-full">
                <BarChart data={tradingActivity}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="time" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="pnl" fill="hsl(var(--primary))" />
                </BarChart>
              </ChartContainer>
            </TabsContent>
          </Tabs>
          
          {/* Quick Stats */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="financial-data text-xs">TODAY'S TRADES</div>
              <div className="trading-value text-lg">247</div>
              <div className="text-xs text-success">+12.3%</div>
            </div>
            <div className="text-center">
              <div className="financial-data text-xs">AVG TRADE SIZE</div>
              <div className="trading-value text-lg">$125K</div>
              <div className="text-xs text-muted-foreground">+5.2%</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}