# @stirlingshire/shared

Shared TypeScript interfaces and types for the Stirlingshire broker-dealer platform.

## Overview

This package contains common type definitions used across all Stirlingshire applications:
- Web Frontend (React + Vite)
- Backend API (NestJS)
- Mobile App (React Native + Expo)

## Type Categories

### User & Account Types (`user.types.ts`)
- User profiles and roles
- Account information and status
- KYC/compliance data

### Trading Types (`trading.types.ts`)
- Order types and status
- Position management
- Trade execution details

### Market Data Types (`market.types.ts`)
- Real-time quotes and trades
- Historical bars and charts
- Order book data
- Asset information

### Portfolio Types (`portfolio.types.ts`)
- Portfolio valuation
- Asset allocation
- Performance metrics
- Transaction history
- Cash movements

### API Types (`api.types.ts`)
- Request/response wrappers
- Authentication types
- Pagination and filtering
- Error handling

## Usage

### In Backend (NestJS)

```typescript
import { Order, OrderStatus, Position } from '@stirlingshire/shared';

// Use in services, controllers, DTOs
@Injectable()
export class OrderService {
  async createOrder(orderRequest: OrderRequest): Promise<Order> {
    // Implementation
  }
}
```

### In Frontend (React)

```typescript
import { User, Account, Portfolio } from '@stirlingshire/shared';

interface DashboardProps {
  user: User;
  account: Account;
  portfolio: Portfolio;
}
```

### In Mobile (React Native)

```typescript
import { Quote, Trade, OrderBook } from '@stirlingshire/shared';

const MarketDataScreen: React.FC = () => {
  // Use shared types for state and props
};
```

## Building

```bash
npm run build
```

## Development

```bash
npm run watch
```

This will watch for changes and rebuild automatically.

## Integration

### Link to Local Projects

For local development, you can link this package:

```bash
cd stirlingshire-shared
npm link

cd ../stirlingshire-backend
npm link @stirlingshire/shared

cd ../stirling-ascend-forge-main
npm link @stirlingshire/shared

cd ../stirlingshire-mobile
npm link @stirlingshire/shared
```

### Production

For production, publish to npm or use a private registry:

```bash
npm publish
```

## Type Safety

All types are compiled with TypeScript strict mode enabled:
- Strict null checks
- No implicit any
- Strict function types
- Strict bind/call/apply

This ensures maximum type safety across the entire platform.
