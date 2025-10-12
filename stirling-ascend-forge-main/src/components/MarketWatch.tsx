import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TrendingUp, TrendingDown, Activity, Plus } from "lucide-react";

interface Quote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  lastUpdate: string;
  bid: number;
  ask: number;
  isLive: boolean;
}

const mockQuotes: Quote[] = [
  { symbol: "AAPL", name: "Apple Inc.", price: 195.50, change: 2.35, changePercent: 1.22, volume: 45678900, lastUpdate: "16:00:00", bid: 195.49, ask: 195.51, isLive: true },
  { symbol: "MSFT", name: "Microsoft Corp.", price: 420.75, change: -5.12, changePercent: -1.20, volume: 23456789, lastUpdate: "16:00:00", bid: 420.74, ask: 420.76, isLive: true },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 165.80, change: 8.92, changePercent: 5.69, volume: 18765432, lastUpdate: "16:00:00", bid: 165.79, ask: 165.81, isLive: true },
  { symbol: "TSLA", name: "Tesla Inc.", price: 248.30, change: -12.45, changePercent: -4.77, volume: 67890123, lastUpdate: "16:00:00", bid: 248.29, ask: 248.31, isLive: true },
  { symbol: "NVDA", name: "NVIDIA Corp.", price: 875.20, change: 15.67, changePercent: 1.82, volume: 34567890, lastUpdate: "16:00:00", bid: 875.19, ask: 875.21, isLive: true },
];

export function MarketWatch() {
  const [selectedSymbols, setSelectedSymbols] = useState<string[]>(["AAPL", "MSFT"]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1000000) {
      return `${(volume / 1000000).toFixed(1)}M`;
    }
    if (volume >= 1000) {
      return `${(volume / 1000).toFixed(1)}K`;
    }
    return volume.toLocaleString();
  };

  const getChangeDisplay = (change: number, changePercent: number) => {
    const isPositive = change >= 0;
    const className = isPositive ? "text-success" : "text-destructive";
    const icon = isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />;
    
    return (
      <div className={`flex items-center space-x-1 ${className}`}>
        {icon}
        <span className="font-mono">
          {isPositive ? '+' : ''}{formatCurrency(change)} ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
        </span>
      </div>
    );
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Market Watch</CardTitle>
          <div className="flex items-center space-x-2">
            <Badge className="bg-live text-primary-foreground">
              <Activity className="w-3 h-3 mr-1" />
              Real-time
            </Badge>
            <Button variant="professional" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Symbol
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Symbol</TableHead>
              <TableHead>Company</TableHead>
              <TableHead className="text-right">Last Price</TableHead>
              <TableHead className="text-right">Change</TableHead>
              <TableHead className="text-right">Bid</TableHead>
              <TableHead className="text-right">Ask</TableHead>
              <TableHead className="text-right">Volume</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockQuotes.map((quote) => (
              <TableRow 
                key={quote.symbol} 
                className={`hover:bg-muted/50 ${selectedSymbols.includes(quote.symbol) ? 'bg-primary/5' : ''}`}
              >
                <TableCell className="font-bold">{quote.symbol}</TableCell>
                <TableCell className="text-muted-foreground">{quote.name}</TableCell>
                <TableCell className="text-right font-mono text-lg">
                  {formatCurrency(quote.price)}
                </TableCell>
                <TableCell className="text-right">
                  {getChangeDisplay(quote.change, quote.changePercent)}
                </TableCell>
                <TableCell className="text-right font-mono text-sm">
                  {formatCurrency(quote.bid)}
                </TableCell>
                <TableCell className="text-right font-mono text-sm">
                  {formatCurrency(quote.ask)}
                </TableCell>
                <TableCell className="text-right font-mono text-sm">
                  {formatVolume(quote.volume)}
                </TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {quote.lastUpdate}
                </TableCell>
                <TableCell>
                  <div className="flex space-x-1">
                    <Button variant="buy" size="trading">
                      Buy
                    </Button>
                    <Button variant="sell" size="trading">
                      Sell
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        <div className="mt-6 p-4 bg-muted rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="font-medium">Market Status:</span> 
              <Badge className="bg-success text-success-foreground ml-2">Open</Badge>
            </div>
            <div>
              <span className="font-medium">Data Feed:</span> 
              <Badge className="bg-live text-primary-foreground ml-2">Real-time</Badge>
            </div>
            <div>
              <span className="font-medium">Symbols Tracked:</span> {mockQuotes.length}
            </div>
            <div>
              <span className="font-medium">Last Update:</span> {new Date().toLocaleTimeString()}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}