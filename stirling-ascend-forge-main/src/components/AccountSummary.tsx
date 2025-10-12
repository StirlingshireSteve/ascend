import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Eye, Plus, Settings } from "lucide-react";

interface Account {
  id: string;
  name: string;
  type: string;
  balance: number;
  status: 'OPEN' | 'PENDING' | 'CLOSED';
  lastActivity: string;
}

const mockAccounts: Account[] = [
  { id: "01HAWBKPSX35T2APJFDV606NAS", name: "John Smith Individual", type: "Individual", balance: 1250000, status: "OPEN", lastActivity: "2024-01-19" },
  { id: "01HAWBKPSX35T2APJFDV606NAT", name: "Smith Family Trust", type: "Trust", balance: 3400000, status: "OPEN", lastActivity: "2024-01-19" },
  { id: "01HAWBKPSX35T2APJFDV606NAU", name: "Tech Corp 401k", type: "Corporate", balance: 8900000, status: "OPEN", lastActivity: "2024-01-18" },
];

export function AccountSummary() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusBadge = (status: Account['status']) => {
    switch (status) {
      case 'OPEN':
        return <Badge className="bg-success text-success-foreground">Open</Badge>;
      case 'PENDING':
        return <Badge className="bg-pending text-pending-foreground">Pending</Badge>;
      case 'CLOSED':
        return <Badge variant="secondary">Closed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <Card className="shadow-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Account Portfolio</CardTitle>
          <Button variant="professional" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Open Account
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Account ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="text-right">Balance</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Activity</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockAccounts.map((account) => (
              <TableRow key={account.id} className="hover:bg-muted/50">
                <TableCell className="font-mono text-xs">{account.id}</TableCell>
                <TableCell className="font-medium">{account.name}</TableCell>
                <TableCell>{account.type}</TableCell>
                <TableCell className="text-right font-mono">
                  {formatCurrency(account.balance)}
                </TableCell>
                <TableCell>{getStatusBadge(account.status)}</TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(account.lastActivity).toLocaleDateString()}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end space-x-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        <div className="mt-6 p-4 bg-muted rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium">Total Accounts:</span> {mockAccounts.length}
            </div>
            <div>
              <span className="font-medium">Total AUM:</span> {formatCurrency(mockAccounts.reduce((sum, acc) => sum + acc.balance, 0))}
            </div>
            <div>
              <span className="font-medium">Apex Integration:</span> <Badge className="bg-live text-primary-foreground ml-2">Connected</Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}