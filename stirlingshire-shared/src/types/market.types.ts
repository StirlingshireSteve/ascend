/**
 * Market Data Types for Stirlingshire Platform
 */

export interface Quote {
  symbol: string;
  bidPrice: number;
  bidSize: number;
  askPrice: number;
  askSize: number;
  lastPrice: number;
  lastSize: number;
  timestamp: Date;
}

export interface Trade {
  symbol: string;
  price: number;
  size: number;
  timestamp: Date;
  conditions?: string[];
}

export interface Bar {
  symbol: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  timestamp: Date;
  timeframe: Timeframe;
}

export enum Timeframe {
  ONE_MIN = '1Min',
  FIVE_MIN = '5Min',
  FIFTEEN_MIN = '15Min',
  THIRTY_MIN = '30Min',
  ONE_HOUR = '1Hour',
  FOUR_HOUR = '4Hour',
  ONE_DAY = '1Day',
  ONE_WEEK = '1Week',
  ONE_MONTH = '1Month',
}

export interface Asset {
  symbol: string;
  name: string;
  exchange: string;
  assetClass: string;
  tradable: boolean;
  marginable: boolean;
  shortable: boolean;
  easyToBorrow: boolean;
  fractionable: boolean;
  status: 'active' | 'inactive';
  minOrderSize?: number;
  minPriceIncrement?: number;
}

export interface OrderBook {
  symbol: string;
  bids: OrderBookLevel[];
  asks: OrderBookLevel[];
  timestamp: Date;
}

export interface OrderBookLevel {
  price: number;
  size: number;
  orderCount?: number;
}

export interface MarketStatus {
  date: Date;
  status: 'open' | 'closed' | 'early_close';
  nextOpen?: Date;
  nextClose?: Date;
}

export interface Watchlist {
  id: string;
  userId: string;
  name: string;
  symbols: string[];
  createdAt: Date;
  updatedAt: Date;
}
