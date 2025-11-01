import { Injectable } from '@nestjs/common';
import {
  Order,
  OrderRequest,
  OrderStatus,
  Position,
  ApiResponse,
} from '@stirlingshire/shared';
import { AscendClient } from '@apexfintechsolutions/ascend-sdk';

@Injectable()
export class OrdersService {
  private ascendClient: AscendClient;

  constructor() {
    // Initialize Apex Ascend SDK client
    this.ascendClient = new AscendClient({
      apiKey: process.env.APEX_API_KEY || '',
      environment: process.env.NODE_ENV === 'production' ? 'production' : 'sandbox',
    });
  }

  /**
   * Create a new order using Apex Ascend
   */
  async createOrder(orderRequest: OrderRequest): Promise<ApiResponse<Order>> {
    try {
      // Use Apex SDK to place order
      const apexOrder = await this.ascendClient.orders.create({
        account_id: orderRequest.accountId,
        symbol: orderRequest.symbol,
        side: orderRequest.side.toLowerCase(),
        type: orderRequest.type.toLowerCase(),
        qty: orderRequest.quantity,
        limit_price: orderRequest.limitPrice,
        stop_price: orderRequest.stopPrice,
        time_in_force: orderRequest.timeInForce || 'day',
      });

      // Map Apex response to our shared Order type
      const order: Order = {
        id: apexOrder.id,
        accountId: apexOrder.account_id,
        symbol: apexOrder.symbol,
        assetClass: apexOrder.asset_class,
        side: orderRequest.side,
        type: orderRequest.type,
        quantity: apexOrder.qty,
        filledQuantity: apexOrder.filled_qty || 0,
        limitPrice: apexOrder.limit_price,
        stopPrice: apexOrder.stop_price,
        timeInForce: orderRequest.timeInForce || 'DAY',
        status: this.mapApexOrderStatus(apexOrder.status),
        submittedAt: new Date(apexOrder.submitted_at),
        clientOrderId: orderRequest.clientOrderId,
        createdAt: new Date(apexOrder.created_at),
        updatedAt: new Date(apexOrder.updated_at),
      };

      return {
        success: true,
        data: order,
        meta: {
          timestamp: new Date(),
        },
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'ORDER_CREATION_FAILED',
          message: error instanceof Error ? error.message : 'Failed to create order',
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
      const apexOrder = await this.ascendClient.orders.get(orderId);

      const order: Order = {
        id: apexOrder.id,
        accountId: apexOrder.account_id,
        symbol: apexOrder.symbol,
        assetClass: apexOrder.asset_class,
        side: apexOrder.side.toUpperCase() as any,
        type: apexOrder.type.toUpperCase() as any,
        quantity: apexOrder.qty,
        filledQuantity: apexOrder.filled_qty || 0,
        limitPrice: apexOrder.limit_price,
        stopPrice: apexOrder.stop_price,
        timeInForce: apexOrder.time_in_force.toUpperCase() as any,
        status: this.mapApexOrderStatus(apexOrder.status),
        submittedAt: new Date(apexOrder.submitted_at),
        filledAt: apexOrder.filled_at ? new Date(apexOrder.filled_at) : undefined,
        createdAt: new Date(apexOrder.created_at),
        updatedAt: new Date(apexOrder.updated_at),
      };

      return {
        success: true,
        data: order,
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'ORDER_NOT_FOUND',
          message: 'Order not found',
          timestamp: new Date(),
        },
      };
    }
  }

  /**
   * Get all positions for an account
   */
  async getPositions(accountId: string): Promise<ApiResponse<Position[]>> {
    try {
      const apexPositions = await this.ascendClient.positions.list(accountId);

      const positions: Position[] = apexPositions.map((pos) => ({
        accountId: pos.account_id,
        symbol: pos.symbol,
        assetClass: pos.asset_class,
        quantity: parseFloat(pos.qty),
        availableQuantity: parseFloat(pos.qty_available || pos.qty),
        averageEntryPrice: parseFloat(pos.avg_entry_price),
        currentPrice: parseFloat(pos.current_price),
        marketValue: parseFloat(pos.market_value),
        costBasis: parseFloat(pos.cost_basis),
        unrealizedPnL: parseFloat(pos.unrealized_pl),
        unrealizedPnLPercent: parseFloat(pos.unrealized_plpc),
        realizedPnL: 0, // Will need to calculate separately
        side: parseFloat(pos.qty) > 0 ? 'LONG' : 'SHORT',
        createdAt: new Date(),
        updatedAt: new Date(),
      }));

      return {
        success: true,
        data: positions,
      };
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'POSITIONS_FETCH_FAILED',
          message: 'Failed to fetch positions',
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
      await this.ascendClient.orders.cancel(orderId);

      const updatedOrder = await this.getOrder(orderId, accountId);
      return updatedOrder;
    } catch (error) {
      return {
        success: false,
        error: {
          code: 'ORDER_CANCEL_FAILED',
          message: 'Failed to cancel order',
          timestamp: new Date(),
        },
      };
    }
  }

  /**
   * Map Apex order status to our shared OrderStatus enum
   */
  private mapApexOrderStatus(apexStatus: string): OrderStatus {
    const statusMap: Record<string, OrderStatus> = {
      new: OrderStatus.PENDING,
      pending_new: OrderStatus.PENDING,
      accepted: OrderStatus.OPEN,
      partially_filled: OrderStatus.PARTIALLY_FILLED,
      filled: OrderStatus.FILLED,
      done_for_day: OrderStatus.FILLED,
      canceled: OrderStatus.CANCELLED,
      expired: OrderStatus.EXPIRED,
      replaced: OrderStatus.CANCELLED,
      pending_cancel: OrderStatus.OPEN,
      pending_replace: OrderStatus.OPEN,
      rejected: OrderStatus.REJECTED,
      suspended: OrderStatus.REJECTED,
      calculated: OrderStatus.FILLED,
    };

    return statusMap[apexStatus.toLowerCase()] || OrderStatus.PENDING;
  }
}
