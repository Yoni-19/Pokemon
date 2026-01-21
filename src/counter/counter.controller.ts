import { Controller, Get, Post, Body } from '@nestjs/common';
import { CounterService } from './counter.service';

interface MultiplyDto {
  factor: number;
}

@Controller('counter')
export class CounterController {
  constructor(private readonly counterService: CounterService) {}

  @Get()
  getCounter() {
    return this.counterService.getCounter();
  }

  @Post()
  create(@Body() body: any) {
    return this.counterService.createCounter(body.valor);
  }

  

  // @Post('increment')
  // incrementCounter() {
  //   return this.counterService.incrementCounter();
  // }

  // @Post('multiply')
  // multiply(@Body() multiplyDto: MultiplyDto) {
  //   return this.counterService.multiply(multiplyDto.factor);
  // }

  // @Post('reset')
  // resetCounter() {
  //   return this.counterService.resetCounter();
  // }
}
