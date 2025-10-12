import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, TrendingUp, TrendingDown } from "lucide-react";

interface Order {
  id: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  quantity: number;
  price: number;
  status: 'PENDING' | 'FILLED' | 'CANCELLED' | 'PARTIAL';
  type: 'MARKET' | 'LIMIT';
  timestamp: string;
  accountId: string;
}

const mockOrders: Order[] = [
  { id: "ORD001", symbol: "AAPL", side: "BUY", quantity: 100, price: 195.50, status: "FILLED", type: "LIMIT", timestamp: "09:30:15", accountId: "ACC001" },
  { id: "ORD002", symbol: "MSFT", side: "SELL", quantity: 50, price: 420.75, status: "PENDING", type: "LIMIT", timestamp: "09:45:22", accountId: "ACC002" },
  { id: "ORD003", symbol: "GOOGL", side: "BUY", quantity: 25, price: 0, status: "FILLED", type: "MARKET", timestamp: "10:15:33", accountId: "ACC001" },
  { id: "ORD004", symbol: "TSLA", side: "SELL", quantity: 75, price: 248.30, status: "PARTIAL", type: "LIMIT", timestamp: "11:20:45", accountId: "ACC003" },
];

export function OrderBook() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'FILLED':
        return <Badge className="bg-success text-success-foreground">Filled</Badge>;
      case 'PENDING':
        return <Badge className="bg-pending text-pending-foreground">Pending</Badge>;
      case 'PARTIAL':
        return <Badge className="bg-warning text-warning-foreground">Partial</Badge>;
      case 'CANCELLED':
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getSideIcon = (side: Order['side']) => {
    return side === 'BUY' ? (
      <TrendingUp className="w-4 h-4 text-buy" />
    ) : (
      <TrendingDown className="w-4 h-4 text-sell" />
    );
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Order Book</CardTitle>
          <div className="flex space-x-2">
            <Button variant="trading" size="trading">
              New Order
            </Button>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Symbol</TableHead>
              <TableHead>Side</TableHead>
              <TableHead className="text-right">Quantity</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockOrders.map((order) => (
              <TableRow key={order.id} className="hover:bg-muted/50">
                <TableCell className="font-mono text-xs">{order.id}</TableCell>
                <TableCell className="font-medium">{order.symbol}</TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    {getSideIcon(order.side)}
                    <span className={order.side === 'BUY' ? 'text-buy' : 'text-sell'}>
                      {order.side}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono">{order.quantity.toLocaleString()}</TableCell>
                <TableCell className="text-right font-mono">
                  {order.type === 'MARKET' ? 'MKT' : formatCurrency(order.price)}
                </TableCell>
                <TableCell>{getStatusBadge(order.status)}</TableCell>
                <TableCell className="text-muted-foreground font-mono text-xs">
                  {order.timestamp}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        <div className="mt-4 flex justify-between items-center text-sm text-muted-foreground">
          <span>Showing {mockOrders.length} recent orders</span>
          <div className="flex space-x-4">
            <span>Pending: {mockOrders.filter(o => o.status === 'PENDING').length}</span>
            <span>Filled: {mockOrders.filter(o => o.status === 'FILLED').length}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}