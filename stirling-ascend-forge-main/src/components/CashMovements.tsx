import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowUpRight, ArrowDownLeft, Clock, CheckCircle, XCircle, Plus } from "lucide-react";

interface CashMovement {
  id: string;
  type: 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER' | 'FEE' | 'DIVIDEND';
  accountId: string;
  accountName: string;
  amount: number;
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  description: string;
  timestamp: string;
  method: 'ACH' | 'WIRE' | 'CHECK' | 'INTERNAL';
  externalRef?: string;
}

const mockMovements: CashMovement[] = [
  { 
    id: "CASH001", 
    type: "DEPOSIT", 
    accountId: "ACC001", 
    accountName: "John Smith Individual", 
    amount: 50000, 
    status: "COMPLETED", 
    description: "Initial funding", 
    timestamp: "2024-01-19T09:30:00", 
    method: "ACH",
    externalRef: "ACH_DEP_001234"
  },
  { 
    id: "CASH002", 
    type: "WITHDRAWAL", 
    accountId: "ACC002", 
    accountName: "Smith Family Trust", 
    amount: 25000, 
    status: "PENDING", 
    description: "Distribution request", 
    timestamp: "2024-01-19T14:15:00", 
    method: "WIRE",
    externalRef: "WIRE_WD_005678"
  },
  { 
    id: "CASH003", 
    type: "DIVIDEND", 
    accountId: "ACC001", 
    accountName: "John Smith Individual", 
    amount: 1250, 
    status: "COMPLETED", 
    description: "AAPL dividend payment", 
    timestamp: "2024-01-18T10:00:00", 
    method: "INTERNAL"
  },
  { 
    id: "CASH004", 
    type: "FEE", 
    accountId: "ACC003", 
    accountName: "Tech Corp 401k", 
    amount: 125, 
    status: "COMPLETED", 
    description: "Monthly management fee", 
    timestamp: "2024-01-18T08:00:00", 
    method: "INTERNAL"
  }
];

export function CashMovements() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const getStatusBadge = (status: CashMovement['status']) => {
    switch (status) {
      case 'COMPLETED':
        return <Badge className="bg-success text-success-foreground"><CheckCircle className="w-3 h-3 mr-1" />Completed</Badge>;
      case 'PENDING':
        return <Badge className="bg-pending text-pending-foreground"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case 'FAILED':
        return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" />Failed</Badge>;
      case 'CANCELLED':
        return <Badge variant="secondary">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeIcon = (type: CashMovement['type']) => {
    switch (type) {
      case 'DEPOSIT':
        return <ArrowDownLeft className="w-4 h-4 text-success" />;
      case 'WITHDRAWAL':
        return <ArrowUpRight className="w-4 h-4 text-destructive" />;
      default:
        return <ArrowUpRight className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getAmountDisplay = (type: CashMovement['type'], amount: number) => {
    const isCredit = type === 'DEPOSIT' || type === 'DIVIDEND';
    const className = isCredit ? "text-success" : "text-destructive";
    const prefix = isCredit ? '+' : '-';
    
    return (
      <span className={`font-mono ${className}`}>
        {prefix}{formatCurrency(amount)}
      </span>
    );
  };

  const pendingMovements = mockMovements.filter(m => m.status === 'PENDING');
  const recentMovements = mockMovements.filter(m => m.status !== 'PENDING').slice(0, 10);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Pending Movements</div>
            <div className="text-2xl font-bold text-pending">{pendingMovements.length}</div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Today's Inflows</div>
            <div className="text-2xl font-bold text-success">$67,250</div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Today's Outflows</div>
            <div className="text-2xl font-bold text-destructive">$25,125</div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Net Movement</div>
            <div className="text-2xl font-bold text-success">+$42,125</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="pending" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="pending">Pending ({pendingMovements.length})</TabsTrigger>
            <TabsTrigger value="recent">Recent Activity</TabsTrigger>
            <TabsTrigger value="all">All Movements</TabsTrigger>
          </TabsList>
          <Button variant="professional">
            <Plus className="w-4 h-4 mr-2" />
            New Movement
          </Button>
        </div>

        <TabsContent value="pending">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Pending Cash Movements</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Account</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Submitted</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingMovements.map((movement) => (
                    <TableRow key={movement.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {getTypeIcon(movement.type)}
                          <span>{movement.type}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{movement.accountName}</div>
                          <div className="text-xs text-muted-foreground font-mono">{movement.accountId}</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-lg">
                        {getAmountDisplay(movement.type, movement.amount)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{movement.method}</Badge>
                      </TableCell>
                      <TableCell>{movement.description}</TableCell>
                      <TableCell>{getStatusBadge(movement.status)}</TableCell>
                      <TableCell className="text-muted-foreground font-mono text-xs">
                        {new Date(movement.timestamp).toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recent">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Account</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentMovements.map((movement) => (
                    <TableRow key={movement.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {getTypeIcon(movement.type)}
                          <span>{movement.type}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{movement.accountName}</div>
                          <div className="text-xs text-muted-foreground font-mono">{movement.accountId}</div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-lg">
                        {getAmountDisplay(movement.type, movement.amount)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{movement.method}</Badge>
                      </TableCell>
                      <TableCell>{movement.description}</TableCell>
                      <TableCell>{getStatusBadge(movement.status)}</TableCell>
                      <TableCell className="text-muted-foreground font-mono text-xs">
                        {new Date(movement.timestamp).toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="all">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>All Cash Movements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Complete movement history with filtering and export capabilities
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}