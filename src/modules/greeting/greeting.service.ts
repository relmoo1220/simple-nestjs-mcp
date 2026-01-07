import { Injectable } from '@nestjs/common';

@Injectable()
export class GreetingService {
  async greetHello() {
    return `Greeting you hello!`;
  }
}
