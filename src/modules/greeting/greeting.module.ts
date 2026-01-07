import { Logger, Module, OnApplicationBootstrap } from '@nestjs/common';
import { GreetingController } from './greeting.controller';
import { GreetingService } from './greeting.service';
import { GreetingTool } from './greeting.tool';

@Module({
  imports: [],
  controllers: [GreetingController],
  providers: [GreetingService, GreetingTool],
})
export class GreetingModule implements OnApplicationBootstrap {
  private readonly logger = new Logger(GreetingModule.name);

  onApplicationBootstrap() {
    this.logger.log('GreetingModule initialized');
  }
}
