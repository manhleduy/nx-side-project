import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { ClientKafka } from '@nestjs/microservices';
@Controller()
export class AppController {
  constructor(private readonly appService: AppService,
    @Inject("KAFKA_SERVICE") private readonly kafkaClient: ClientKafka
  ) {}

  @Get()
  getData() {
    return this.appService.getData();
  }

  @MessagePattern("order-created")
  handleOrderCreated(@Payload() order: any ){
    console.log('[order service]: Receive new order', order)
    this.kafkaClient.emit("process-payment", order)
  }




}
