/**
 * Portfolio and Performance Types for Stirlingshire Platform
 */

export interface Portfolio {
  accountId: string;
  totalValue: number;
  cashBalance: number;
  positionsValue: number;
  buyingPower: number;
  dayPnL: number;
  dayPnLPercent: number;
  totalPnL: number;
  totalPnLPercent: number;
  marginUsed: number;
  marginAvailable: number;
  lastUpdated: Date;
}

export interface PortfolioAllocation {
  accountId: string;
  allocations: AssetAllocation[];
  diversificationScore: number;
  riskScore: number;
}

export interface AssetAllocation {
  assetClass: string;
  symbol?: string;
  value: number;
  percentage: number;
  quantity?: number;
}

export interface PerformanceMetrics {
  accountId: string;
  timeframe: 'day' | 'week' | 'month' | 'quarter' | 'year' | 'ytd' | 'all';
  returnPercent: number;
  returnDollar: number;
  sharpeRatio?: number;
  maxDrawdown?: number;
  winRate?: number;
  profitFactor?: number;
  totalTrades?: number;
}

export interface Transaction {
  id: string;
  accountId: string;
  type: TransactionType;
  amount: number;
  description: string;
  symbol?: string;
  quantity?: number;
  price?: number;
  status: TransactionStatus;
  timestamp: Date;
  settledAt?: Date;
}

export enum TransactionType {
  DEPOSIT = 'DEPOSIT',
  WITHDRAWAL = 'WITHDRAWAL',
  BUY = 'BUY',
  SELL = 'SELL',
  DIVIDEND = 'DIVIDEND',
  INTEREST = 'INTEREST',
  FEE = 'FEE',
  TAX = 'TAX',
  TRANSFER = 'TRANSFER',
  ADJUSTMENT = 'ADJUSTMENT',
}

export enum TransactionStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
}

export interface CashMovement {
  id: string;
  accountId: string;
  type: 'DEPOSIT' | 'WITHDRAWAL';
  method: PaymentMethod;
  amount: number;
  status: TransactionStatus;
  requestedAt: Date;
  processedAt?: Date;
  settledAt?: Date;
  estimatedSettlement?: Date;
}

export enum PaymentMethod {
  ACH = 'ACH',
  WIRE = 'WIRE',
  CHECK = 'CHECK',
  INTERNAL_TRANSFER = 'INTERNAL_TRANSFER',
}
