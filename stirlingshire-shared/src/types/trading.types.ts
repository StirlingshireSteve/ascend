/**
 * Trading Types for Stirlingshire Platform
 */

export enum OrderSide {
  BUY = 'BUY',
  SELL = 'SELL',
}

export enum OrderType {
  MARKET = 'MARKET',
  LIMIT = 'LIMIT',
  STOP = 'STOP',
  STOP_LIMIT = 'STOP_LIMIT',
  TRAILING_STOP = 'TRAILING_STOP',
}

export enum OrderStatus {
  PENDING = 'PENDING',
  OPEN = 'OPEN',
  PARTIALLY_FILLED = 'PARTIALLY_FILLED',
  FILLED = 'FILLED',
  CANCELLED = 'CANCELLED',
  REJECTED = 'REJECTED',
  EXPIRED = 'EXPIRED',
}

export enum TimeInForce {
  DAY = 'DAY',
  GTC = 'GTC', // Good Till Cancelled
  IOC = 'IOC', // Immediate or Cancel
  FOK = 'FOK', // Fill or Kill
  GTD = 'GTD', // Good Till Date
}

export enum AssetClass {
  EQUITY = 'EQUITY',
  OPTION = 'OPTION',
  FUTURE = 'FUTURE',
  FOREX = 'FOREX',
  CRYPTO = 'CRYPTO',
  FIXED_INCOME = 'FIXED_INCOME',
}

export interface Order {
  id: string;
  accountId: string;
  symbol: string;
  assetClass: AssetClass;
  side: OrderSide;
  type: OrderType;
  quantity: number;
  filledQuantity: number;
  limitPrice?: number;
  stopPrice?: number;
  trailingPercent?: number;
  timeInForce: TimeInForce;
  status: OrderStatus;
  submittedAt: Date;
  filledAt?: Date;
  cancelledAt?: Date;
  expiredAt?: Date;
  extendedHours?: boolean;
  clientOrderId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Position {
  accountId: string;
  symbol: string;
  assetClass: AssetClass;
  quantity: number;
  availableQuantity: number;
  averageEntryPrice: number;
  currentPrice: number;
  marketValue: number;
  costBasis: number;
  unrealizedPnL: number;
  unrealizedPnLPercent: number;
  realizedPnL: number;
  side: 'LONG' | 'SHORT';
  createdAt: Date;
  updatedAt: Date;
}

export interface Execution {
  id: string;
  orderId: string;
  accountId: string;
  symbol: string;
  side: OrderSide;
  quantity: number;
  price: number;
  commission: number;
  fees: number;
  executedAt: Date;
  venue?: string;
  executionId?: string;
}

export interface OrderRequest {
  accountId: string;
  symbol: string;
  side: OrderSide;
  type: OrderType;
  quantity: number;
  limitPrice?: number;
  stopPrice?: number;
  trailingPercent?: number;
  timeInForce?: TimeInForce;
  extendedHours?: boolean;
  clientOrderId?: string;
}

export interface OrderCancelRequest {
  orderId: string;
  accountId: string;
}
