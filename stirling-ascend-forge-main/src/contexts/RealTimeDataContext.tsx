import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Real-time data types
interface Quote {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  timestamp: string;
}

interface CashMovement {
  id: string;
  type: 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER' | 'FEE' | 'DIVIDEND';
  accountId: string;
  amount: number;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  timestamp: string;
}

interface OrderUpdate {
  orderId: string;
  status: 'PENDING' | 'FILLED' | 'CANCELLED' | 'PARTIAL';
  fillPrice?: number;
  fillQuantity?: number;
  timestamp: string;
}

interface RealTimeState {
  quotes: Record<string, Quote>;
  cashMovements: CashMovement[];
  orderUpdates: OrderUpdate[];
  connectionStatus: 'CONNECTED' | 'DISCONNECTED' | 'RECONNECTING';
  lastUpdate: Date;
}

type RealTimeAction =
  | { type: 'QUOTE_UPDATE'; payload: Quote }
  | { type: 'CASH_MOVEMENT'; payload: CashMovement }
  | { type: 'ORDER_UPDATE'; payload: OrderUpdate }
  | { type: 'CONNECTION_STATUS'; payload: 'CONNECTED' | 'DISCONNECTED' | 'RECONNECTING' }
  | { type: 'SET_LAST_UPDATE'; payload: Date };

const initialState: RealTimeState = {
  quotes: {},
  cashMovements: [],
  orderUpdates: [],
  connectionStatus: 'DISCONNECTED',
  lastUpdate: new Date(),
};

function realTimeReducer(state: RealTimeState, action: RealTimeAction): RealTimeState {
  switch (action.type) {
    case 'QUOTE_UPDATE':
      return {
        ...state,
        quotes: {
          ...state.quotes,
          [action.payload.symbol]: action.payload,
        },
        lastUpdate: new Date(),
      };
    
    case 'CASH_MOVEMENT':
      return {
        ...state,
        cashMovements: [action.payload, ...state.cashMovements.slice(0, 99)], // Keep last 100
        lastUpdate: new Date(),
      };
    
    case 'ORDER_UPDATE':
      return {
        ...state,
        orderUpdates: [action.payload, ...state.orderUpdates.slice(0, 99)], // Keep last 100
        lastUpdate: new Date(),
      };
    
    case 'CONNECTION_STATUS':
      return {
        ...state,
        connectionStatus: action.payload,
      };
    
    case 'SET_LAST_UPDATE':
      return {
        ...state,
        lastUpdate: action.payload,
      };
    
    default:
      return state;
  }
}

interface RealTimeContextType {
  state: RealTimeState;
  subscribeToQuotes: (symbols: string[]) => void;
  unsubscribeFromQuotes: (symbols: string[]) => void;
  getQuote: (symbol: string) => Quote | undefined;
  getCashMovements: (accountId?: string) => CashMovement[];
  getOrderUpdates: (accountId?: string) => OrderUpdate[];
}

const RealTimeContext = createContext<RealTimeContextType | undefined>(undefined);

export function useRealTimeData() {
  const context = useContext(RealTimeContext);
  if (!context) {
    throw new Error('useRealTimeData must be used within a RealTimeDataProvider');
  }
  return context;
}

interface RealTimeDataProviderProps {
  children: React.ReactNode;
}

export function RealTimeDataProvider({ children }: RealTimeDataProviderProps) {
  const [state, dispatch] = useReducer(realTimeReducer, initialState);

  // Simulate real-time data updates
  useEffect(() => {
    const mockQuoteUpdates = () => {
      const symbols = ['AAPL', 'MSFT', 'GOOGL', 'TSLA', 'NVDA'];
      const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
      
      const basePrice = 100 + Math.random() * 500;
      const change = (Math.random() - 0.5) * 10;
      const changePercent = (change / basePrice) * 100;
      
      const quote: Quote = {
        symbol: randomSymbol,
        price: basePrice + change,
        change,
        changePercent,
        volume: Math.floor(Math.random() * 10000000),
        timestamp: new Date().toISOString(),
      };
      
      dispatch({ type: 'QUOTE_UPDATE', payload: quote });
    };

    // Start with connected status
    dispatch({ type: 'CONNECTION_STATUS', payload: 'CONNECTED' });
    
    // Update quotes every 2-5 seconds
    const quoteInterval = setInterval(() => {
      mockQuoteUpdates();
    }, 2000 + Math.random() * 3000);

    return () => {
      clearInterval(quoteInterval);
    };
  }, []);

  const subscribeToQuotes = (symbols: string[]) => {
    console.log('Subscribing to quotes for:', symbols);
    // In real implementation, this would establish WebSocket connections
    // or polling for the specified symbols
  };

  const unsubscribeFromQuotes = (symbols: string[]) => {
    console.log('Unsubscribing from quotes for:', symbols);
    // In real implementation, this would close WebSocket connections
    // or stop polling for the specified symbols
  };

  const getQuote = (symbol: string): Quote | undefined => {
    return state.quotes[symbol];
  };

  const getCashMovements = (accountId?: string): CashMovement[] => {
    if (accountId) {
      return state.cashMovements.filter(movement => movement.accountId === accountId);
    }
    return state.cashMovements;
  };

  const getOrderUpdates = (accountId?: string): OrderUpdate[] => {
    // In real implementation, this would filter by account
    return state.orderUpdates;
  };

  const contextValue: RealTimeContextType = {
    state,
    subscribeToQuotes,
    unsubscribeFromQuotes,
    getQuote,
    getCashMovements,
    getOrderUpdates,
  };

  return (
    <RealTimeContext.Provider value={contextValue}>
      {children}
    </RealTimeContext.Provider>
  );
}