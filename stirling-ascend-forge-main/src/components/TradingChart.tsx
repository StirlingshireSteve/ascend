import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  LineChart, 
  Line,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  Maximize2,
  Settings,
  BarChart3,
  LineChart as LineChartIcon
} from "lucide-react";

interface TradingChartProps {
  symbol?: string;
  timeframe?: string;
}

// Mock real-time data
const generateOHLCData = (days: number) => {
  const data = [];
  let price = 150.50;
  const now = new Date();
  
  for (let i = days; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const open = price;
    const variation = (Math.random() - 0.5) * 10;
    const close = open + variation;
    const high = Math.max(open, close) + Math.random() * 3;
    const low = Math.min(open, close) - Math.random() * 3;
    const volume = Math.floor(Math.random() * 1000000) + 500000;
    
    data.push({
      timestamp: timestamp.toISOString().split('T')[0],
      time: timestamp.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
      }),
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume,
      price: parseFloat(close.toFixed(2))
    });
    
    price = close;
  }
  
  return data;
};

const chartConfig = {
  price: {
    label: "Price",
    color: "hsl(var(--primary))",
  },
  volume: {
    label: "Volume",
    color: "hsl(var(--accent))",
  },
  high: {
    label: "High",
    color: "hsl(var(--success))",
  },
  low: {
    label: "Low",
    color: "hsl(var(--destructive))",
  }
};

export function TradingChart({ symbol = "AAPL", timeframe = "1D" }: TradingChartProps) {
  const [chartData, setChartData] = useState(generateOHLCData(30));
  const [chartType, setChartType] = useState<'line' | 'area' | 'candlestick'>('area');
  const [isLive, setIsLive] = useState(true);
  const [currentPrice, setCurrentPrice] = useState(chartData[chartData.length - 1]?.price || 0);

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setChartData(prev => {
        const lastPrice = prev[prev.length - 1]?.price || 150;
        const variation = (Math.random() - 0.5) * 2;
        const newPrice = parseFloat((lastPrice + variation).toFixed(2));
        
        setCurrentPrice(newPrice);
        
        const newDataPoint = {
          timestamp: new Date().toISOString().split('T')[0],
          time: new Date().toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: false 
          }),
          open: lastPrice,
          high: Math.max(lastPrice, newPrice) + Math.random() * 0.5,
          low: Math.min(lastPrice, newPrice) - Math.random() * 0.5,
          close: newPrice,
          volume: Math.floor(Math.random() * 100000) + 50000,
          price: newPrice
        };
        
        return [...prev.slice(-29), newDataPoint];
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isLive]);

  const priceChange = chartData.length > 1 
    ? chartData[chartData.length - 1].price - chartData[chartData.length - 2].price
    : 0;
  const priceChangePercent = chartData.length > 1 
    ? (priceChange / chartData[chartData.length - 2].price) * 100
    : 0;

  const renderChart = () => {
    switch (chartType) {
      case 'line':
        return (
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              domain={['dataMin - 1', 'dataMax + 1']}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke="hsl(var(--primary))" 
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        );
      
      case 'area':
        return (
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.05}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              domain={['dataMin - 1', 'dataMax + 1']}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              type="monotone"
              dataKey="price"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              fill="url(#priceGradient)"
            />
          </AreaChart>
        );
      
      default:
        return (
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.05}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              domain={['dataMin - 1', 'dataMax + 1']}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              type="monotone"
              dataKey="price"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              fill="url(#priceGradient)"
            />
          </AreaChart>
        );
    }
  };

  return (
    <Card className="shadow-professional bg-chart">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="professional-header text-lg">{symbol}</CardTitle>
            <div className="flex items-center space-x-4">
              <div className="trading-value text-2xl">${currentPrice.toFixed(2)}</div>
              <div className={`flex items-center text-sm ${priceChange >= 0 ? 'text-success' : 'text-destructive'}`}>
                {priceChange >= 0 ? (
                  <TrendingUp className="w-4 h-4 mr-1" />
                ) : (
                  <TrendingDown className="w-4 h-4 mr-1" />
                )}
                {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)} ({priceChangePercent >= 0 ? '+' : ''}{priceChangePercent.toFixed(2)}%)
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Badge variant={isLive ? "default" : "secondary"} className="bg-live text-success-foreground">
              <Activity className="w-3 h-3 mr-1" />
              {isLive ? "LIVE" : "DELAYED"}
            </Badge>
            
            <div className="flex items-center space-x-1">
              <Button
                variant={chartType === 'line' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setChartType('line')}
                className="h-8 w-8 p-0"
              >
                <LineChartIcon className="w-4 h-4" />
              </Button>
              <Button
                variant={chartType === 'area' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setChartType('area')}
                className="h-8 w-8 p-0"
              >
                <BarChart3 className="w-4 h-4" />
              </Button>
            </div>
            
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <Settings className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
              <Maximize2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        <ChartContainer config={chartConfig} className="h-[400px] w-full">
          {renderChart()}
        </ChartContainer>
        
        {/* Volume Chart */}
        <div className="p-6 pt-0">
          <ChartContainer config={chartConfig} className="h-[100px] w-full">
            <BarChart data={chartData}>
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
              <Bar dataKey="volume" fill="hsl(var(--accent))" opacity={0.7} />
            </BarChart>
          </ChartContainer>
        </div>
        
        {/* Quick Stats */}
        <div className="px-6 pb-6">
          <div className="grid grid-cols-4 gap-4 text-center">
            <div>
              <div className="financial-data text-xs">HIGH</div>
              <div className="trading-value text-sm text-success">
                ${Math.max(...chartData.map(d => d.high)).toFixed(2)}
              </div>
            </div>
            <div>
              <div className="financial-data text-xs">LOW</div>
              <div className="trading-value text-sm text-destructive">
                ${Math.min(...chartData.map(d => d.low)).toFixed(2)}
              </div>
            </div>
            <div>
              <div className="financial-data text-xs">VOLUME</div>
              <div className="trading-value text-sm">
                {(chartData[chartData.length - 1]?.volume / 1000000).toFixed(1)}M
              </div>
            </div>
            <div>
              <div className="financial-data text-xs">AVG VOL</div>
              <div className="trading-value text-sm">
                {(chartData.reduce((sum, d) => sum + d.volume, 0) / chartData.length / 1000000).toFixed(1)}M
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}