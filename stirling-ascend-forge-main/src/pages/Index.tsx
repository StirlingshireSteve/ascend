import { TradingDashboard } from "@/components/TradingDashboard";

const Index = () => {
  // In a real implementation, this would come from authentication context
  const userRole = 'supervisor' as const;
  const accountId = "01HAWBKPSX35T2APJFDV606NAS";

  return (
    <TradingDashboard 
      accountId={accountId}
      userRole={userRole}
    />
  );
};

export default Index;
