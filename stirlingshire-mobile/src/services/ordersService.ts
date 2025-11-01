/**
 * Orders Service - Mobile
 * Uses shared types and Apex SDK for trading operations
 */

import { AscendClient } from '@apexfintechsolutions/ascend-sdk';
import {
  Order,
  OrderRequest,
  Position,
  ApiResponse,
  OrderSide,
  OrderType,
} from '@stirlingshire/shared';
import AsyncStorage from '@react-native-async-storage/async-storage';

class OrdersService {
  private ascendClient: AscendClient;
  private backendUrl: string;

  constructor() {
    // Initialize Apex SDK
    this.ascendClient = new AscendClient({
      apiKey: process.env.EXPO_PUBLIC_APEX_API_KEY || '',
      environment: process.env.EXPO_PUBLIC_APEX_ENVIRONMENT || 'sandbox',
    });

    this.backendUrl = process.env.EXPO_PUBLIC_BACKEND_URL || 'http://localhost:3000';
  }

  /**
   * Create a new order via backend API
   */
  async createOrder(orderRequest: OrderRequest): Promise<ApiResponse<Order>> {
    try {
      const token = await this.getAccessToken();
      const response = await fetch(`${this.backendUrl}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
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
      const token = await this.getAccessToken();
      const response = await fetch(
        `${this.backendUrl}/api/orders/${orderId}?accountId=${accountId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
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
      const token = await this.getAccessToken();
      const response = await fetch(
        `${this.backendUrl}/api/orders/${orderId}?accountId=${accountId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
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
      const token = await this.getAccessToken();
      const response = await fetch(
        `${this.backendUrl}/api/orders/positions/${accountId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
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
   * Get access token from secure storage
   */
  private async getAccessToken(): Promise<string> {
    try {
      const token = await AsyncStorage.getItem('access_token');
      return token || '';
    } catch (error) {
      console.error('Error getting access token:', error);
      return '';
    }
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
