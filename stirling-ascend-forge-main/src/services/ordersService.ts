/**
 * Orders Service - Frontend
 * Uses shared types and Apex SDK for trading operations
 */

import { AscendClient } from '@apexfintechsolutions/ascend-sdk';
import {
  Order,
  OrderRequest,
  Position,
  ApiResponse,
  OrderStatus,
  OrderSide,
  OrderType,
} from '@stirlingshire/shared';

class OrdersService {
  private ascendClient: AscendClient;
  private backendUrl: string;

  constructor() {
    // Initialize Apex SDK
    this.ascendClient = new AscendClient({
      apiKey: import.meta.env.VITE_APEX_API_KEY || '',
      environment: import.meta.env.VITE_APEX_ENVIRONMENT || 'sandbox',
    });

    this.backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
  }

  /**
   * Create a new order via backend API
   */
  async createOrder(orderRequest: OrderRequest): Promise<ApiResponse<Order>> {
    try {
      const response = await fetch(`${this.backendUrl}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.getAccessToken()}`,
        },
        body: JSON.stringify(orderRequest),
      });

      if (!response.ok) {
        throw new Error('Failed to create order');
      }

      return await response.json();
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'ORDER_CREATION_FAILED',
          message: error instanceof Error ? error.message : 'Unknown error',
          timestamp: new Date(),
        },
      };
    }
  }

  /**
   * Get order by ID
   */
  async getOrder(orderId: string, accountId: string): Promise<ApiResponse<Order>> {
    try {
      const response = await fetch(
        `${this.backendUrl}/api/orders/${orderId}?accountId=${accountId}`,
        {
          headers: {
            Authorization: `Bearer ${this.getAccessToken()}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch order');
      }

      return await response.json();
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'ORDER_FETCH_FAILED',
          message: error instanceof Error ? error.message : 'Unknown error',
          timestamp: new Date(),
        },
      };
    }
  }

  /**
   * Cancel an order
   */
  async cancelOrder(orderId: string, accountId: string): Promise<ApiResponse<Order>> {
    try {
      const response = await fetch(
        `${this.backendUrl}/api/orders/${orderId}?accountId=${accountId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${this.getAccessToken()}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('Failed to cancel order');
      }

      return await response.json();
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'ORDER_CANCEL_FAILED',
          message: error instanceof Error ? error.message : 'Unknown error',
          timestamp: new Date(),
        },
      };
    }
  }

  /**
   * Get positions for an account
   */
  async getPositions(accountId: string): Promise<ApiResponse<Position[]>> {
    try {
      const response = await fetch(
        `${this.backendUrl}/api/orders/positions/${accountId}`,
        {
          headers: {
            Authorization: `Bearer ${this.getAccessToken()}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch positions');
      }

      return await response.json();
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'POSITIONS_FETCH_FAILED',
          message: error instanceof Error ? error.message : 'Unknown error',
          timestamp: new Date(),
        },
      };
    }
  }

  /**
   * Get access token from storage
   */
  private getAccessToken(): string {
    return localStorage.getItem('access_token') || '';
  }

  /**
   * Create a quick market order helper
   */
  async createMarketOrder(
    accountId: string,
    symbol: string,
    side: OrderSide,
    quantity: number
  ): Promise<ApiResponse<Order>> {
    const orderRequest: OrderRequest = {
      accountId,
      symbol,
      side,
      type: OrderType.MARKET,
      quantity,
      timeInForce: 'DAY',
    };

    return this.createOrder(orderRequest);
  }

  /**
   * Create a limit order helper
   */
  async createLimitOrder(
    accountId: string,
    symbol: string,
    side: OrderSide,
    quantity: number,
    limitPrice: number
  ): Promise<ApiResponse<Order>> {
    const orderRequest: OrderRequest = {
      accountId,
      symbol,
      side,
      type: OrderType.LIMIT,
      quantity,
      limitPrice,
      timeInForce: 'GTC',
    };

    return this.createOrder(orderRequest);
  }
}

// Export singleton instance
export const ordersService = new OrdersService();
