import { Controller, Post, Get, Delete, Body, Param, Query } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrderRequest, ApiResponse, Order, Position } from '@stirlingshire/shared';

@Controller('api/orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async createOrder(@Body() orderRequest: OrderRequest): Promise<ApiResponse<Order>> {
    return this.ordersService.createOrder(orderRequest);
  }

  @Get(':orderId')
  async getOrder(
    @Param('orderId') orderId: string,
    @Query('accountId') accountId: string,
  ): Promise<ApiResponse<Order>> {
    return this.ordersService.getOrder(orderId, accountId);
  }

  @Delete(':orderId')
  async cancelOrder(
    @Param('orderId') orderId: string,
    @Query('accountId') accountId: string,
  ): Promise<ApiResponse<Order>> {
    return this.ordersService.cancelOrder(orderId, accountId);
  }

  @Get('positions/:accountId')
  async getPositions(
    @Param('accountId') accountId: string,
  ): Promise<ApiResponse<Position[]>> {
    return this.ordersService.getPositions(accountId);
  }
}
