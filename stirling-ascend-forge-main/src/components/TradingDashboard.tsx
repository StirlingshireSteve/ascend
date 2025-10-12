import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Activity, 
  Users, 
  AlertTriangle,
  RefreshCw
} from "lucide-react";
import { AccountSummary } from "./AccountSummary";
import { OrderBook } from "./OrderBook";
import { MarketWatch } from "./MarketWatch";
import { CashMovements } from "./CashMovements";
import { TradingChart } from "./TradingChart";
import { AnalyticsPanel } from "./AnalyticsPanel";

interface TradingDashboardProps {
  accountId?: string;
  userRole: 'trader' | 'supervisor' | 'admin';
}

export function TradingDashboard({ accountId, userRole }: TradingDashboardProps) {
  const [isLive, setIsLive] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="professional-header text-2xl text-foreground">
                STIRLINGSHIRE INVESTMENTS
              </h1>
              <Badge variant={isLive ? "default" : "secondary"} className="market-status bg-live text-success-foreground">
                <Activity className="w-3 h-3 mr-1" />
                {isLive ? "LIVE" : "DELAYED"}
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="financial-data text-muted-foreground">
                LAST UPDATE: {lastUpdate.toLocaleTimeString()}
              </div>
              <Button 
                variant="professional" 
                size="sm"
                onClick={() => setLastUpdate(new Date())}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <div className="trading-label">
                ROLE: {userRole.toUpperCase()}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <div className="container mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          {/* Key Metrics */}
          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="trading-label">
                TOTAL AUM
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="trading-value">$127.4M</div>
              <div className="flex items-center text-sm text-success">
                <TrendingUp className="w-4 h-4 mr-1" />
                +2.4% today
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="trading-label">
                ACTIVE ORDERS
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="trading-value">247</div>
              <div className="flex items-center text-sm text-pending">
                <AlertTriangle className="w-4 h-4 mr-1" />
                12 pending review
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="trading-label">
                CASH AVAILABLE
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="trading-value">$8.2M</div>
              <div className="flex items-center text-sm text-muted-foreground">
                <DollarSign className="w-4 h-4 mr-1" />
                Across all accounts
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="trading-label">
                ACTIVE CLIENTS
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="trading-value">342</div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Users className="w-4 h-4 mr-1" />
                18 new this month
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="trading" className="space-y-6">
          <TabsList className={`grid w-full ${userRole === 'supervisor' ? 'grid-cols-7' : 'grid-cols-6'}`}>
            <TabsTrigger value="trading">Trading</TabsTrigger>
            <TabsTrigger value="charts">Charts</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="accounts">Accounts</TabsTrigger>
            <TabsTrigger value="cash">Cash Movements</TabsTrigger>
            <TabsTrigger value="market">Market Watch</TabsTrigger>
            {userRole === 'supervisor' && (
              <TabsTrigger value="supervision">Supervision</TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="trading" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <OrderBook />
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="professional-header">QUICK ORDER ENTRY</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="buy" size="wide">
                      BUY ORDER
                    </Button>
                    <Button variant="sell" size="wide">
                      SELL ORDER
                    </Button>
                  </div>
                  <div className="financial-data text-center">
                    APEX ASCEND INTEGRATION READY
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="charts" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TradingChart symbol="AAPL" />
              <TradingChart symbol="MSFT" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <TradingChart symbol="GOOGL" />
              <TradingChart symbol="TSLA" />
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <AnalyticsPanel />
          </TabsContent>

          <TabsContent value="accounts">
            <AccountSummary />
          </TabsContent>

          <TabsContent value="cash">
            <CashMovements />
          </TabsContent>

          <TabsContent value="market">
            <MarketWatch />
          </TabsContent>

          {userRole === 'supervisor' && (
            <TabsContent value="supervision">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="professional-header">SUPERVISORY DASHBOARD</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 financial-data">
                    SUPERVISORY CONTROLS AND COMPLIANCE MONITORING
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
}