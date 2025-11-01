# Stirlingshire Platform

A modern, scalable broker-dealer platform built with TypeScript across web, backend, and mobile.

## Architecture Overview

This monorepo contains four main projects:

1. **stirling-ascend-forge-main** - React web frontend (Vite + TypeScript)
2. **stirlingshire-backend** - NestJS backend API
3. **stirlingshire-mobile** - React Native mobile app (Expo)
4. **stirlingshire-shared** - Shared TypeScript types and interfaces

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, TailwindCSS, shadcn/ui
- **Backend**: NestJS, TypeScript, Node.js
- **Mobile**: React Native, Expo, TypeScript
- **Shared Types**: TypeScript with strict mode
- **Integration**: Apex Ascend SDK for broker-dealer operations

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Apex Fintech Solutions API credentials

### Installation

1. **Install Apex SDK in Frontend**
```bash
cd stirling-ascend-forge-main
npm install
```

2. **Set up Backend**
```bash
cd ../stirlingshire-backend
npm install
```

3. **Set up Mobile**
```bash
cd ../stirlingshire-mobile
npm install
```

4. **Build Shared Types**
```bash
cd ../stirlingshire-shared
npm install
npm run build
```

### Configuration

#### Frontend (.env)
Create `stirling-ascend-forge-main/.env`:
```env
VITE_APEX_API_KEY=your_apex_api_key
VITE_APEX_ENVIRONMENT=sandbox
VITE_BACKEND_URL=http://localhost:3000
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
```

#### Backend (.env)
Create `stirlingshire-backend/.env`:
```env
APEX_API_KEY=your_apex_api_key
APEX_ENVIRONMENT=sandbox
NODE_ENV=development
PORT=3000
```

#### Mobile (.env)
Create `stirlingshire-mobile/.env`:
```env
EXPO_PUBLIC_APEX_API_KEY=your_apex_api_key
EXPO_PUBLIC_APEX_ENVIRONMENT=sandbox
EXPO_PUBLIC_BACKEND_URL=http://localhost:3000
```

### Running the Platform

#### Development Mode

**Backend:**
```bash
cd stirlingshire-backend
npm run start:dev
```

**Frontend:**
```bash
cd stirling-ascend-forge-main
npm run dev
```

**Mobile:**
```bash
cd stirlingshire-mobile
npm start
```

**Shared Types (watch mode):**
```bash
cd stirlingshire-shared
npm run watch
```

#### Production Build

**Backend:**
```bash
cd stirlingshire-backend
npm run build
npm run start:prod
```

**Frontend:**
```bash
cd stirling-ascend-forge-main
npm run build
npm run preview
```

**Mobile:**
```bash
cd stirlingshire-mobile
npm run build
```

## Project Structure

### Frontend (stirling-ascend-forge-main)
```
src/
??? components/       # React components
?   ??? ui/          # shadcn/ui components
?   ??? TradingDashboard.tsx
?   ??? OrderBook.tsx
?   ??? ...
??? services/        # API services
?   ??? ordersService.ts
?   ??? apexAscendApi.ts
??? contexts/        # React contexts
??? hooks/           # Custom hooks
??? pages/           # Page components
```

### Backend (stirlingshire-backend)
```
src/
??? modules/
?   ??? orders/
?       ??? orders.controller.ts
?       ??? orders.service.ts
?       ??? orders.module.ts
??? app.module.ts
??? main.ts
```

### Mobile (stirlingshire-mobile)
```
src/
??? services/
    ??? ordersService.ts
```

### Shared Types (stirlingshire-shared)
```
src/
??? types/
?   ??? user.types.ts        # User & account types
?   ??? trading.types.ts     # Orders, positions, executions
?   ??? market.types.ts      # Quotes, trades, market data
?   ??? portfolio.types.ts   # Portfolio, performance
?   ??? api.types.ts         # API requests/responses
??? index.ts
```

## TypeScript Configuration

All projects use TypeScript strict mode for maximum type safety:
- Strict null checks
- No implicit any
- Strict function types
- No unused locals/parameters
- Consistent casing enforcement

## Shared Types Usage

The shared types package ensures consistency across all applications:

```typescript
// In any project
import { Order, OrderRequest, Position } from '@stirlingshire/shared';

const order: Order = {
  id: '123',
  accountId: 'acc-456',
  symbol: 'AAPL',
  // ... fully typed
};
```

## API Integration

### Apex Ascend SDK

The platform integrates with Apex Fintech Solutions using their TypeScript SDK:

**Backend Example:**
```typescript
import { AscendClient } from '@apexfintechsolutions/ascend-sdk';
import { Order, OrderRequest } from '@stirlingshire/shared';

const client = new AscendClient({
  apiKey: process.env.APEX_API_KEY,
  environment: 'sandbox',
});

const order = await client.orders.create({...});
```

**Frontend/Mobile Example:**
```typescript
import { ordersService } from './services/ordersService';
import { OrderSide, OrderType } from '@stirlingshire/shared';

const result = await ordersService.createMarketOrder(
  accountId,
  'AAPL',
  OrderSide.BUY,
  100
);
```

## Features

### Trading
- Market, limit, stop, and stop-limit orders
- Real-time order status tracking
- Position management
- Order book visualization

### Account Management
- Multiple account types (Individual, Joint, Corporate, IRA, Trust)
- Account status tracking
- KYC/compliance data

### Portfolio
- Real-time portfolio valuation
- Asset allocation tracking
- Performance metrics
- P&L calculations

### Market Data
- Real-time quotes and trades
- Historical charts
- Order book depth
- Watchlists

### Cash Management
- ACH deposits and withdrawals
- Bank relationship management
- Transaction history

## Testing

**Backend:**
```bash
cd stirlingshire-backend
npm test
npm run test:e2e
```

**Frontend:**
```bash
cd stirling-ascend-forge-main
npm test
```

**Mobile:**
```bash
cd stirlingshire-mobile
npm test
```

## Deployment

### Backend (NestJS)
Deploy to any Node.js hosting platform:
- AWS Elastic Beanstalk
- Heroku
- DigitalOcean App Platform
- Railway

### Frontend (React)
Deploy to static hosting:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Cloudflare Pages

### Mobile (React Native)
Build and deploy to app stores:
```bash
# iOS
eas build --platform ios

# Android
eas build --platform android
```

## Security Considerations

1. **API Keys**: Never commit API keys. Use environment variables.
2. **Authentication**: Implement proper JWT authentication
3. **CORS**: Configure CORS properly in backend
4. **HTTPS**: Always use HTTPS in production
5. **Input Validation**: Validate all user inputs
6. **Rate Limiting**: Implement rate limiting on API endpoints

## Contributing

1. Create feature branch from `main`
2. Make changes with descriptive commits
3. Ensure all tests pass
4. Update documentation as needed
5. Submit pull request

## License

Proprietary - Stirlingshire Platform

## Support

For issues and questions, contact the development team.
