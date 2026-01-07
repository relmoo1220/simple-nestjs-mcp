import { Module, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { WeatherService } from './weather.service';
import { WeatherController } from './weather.controller';
import { WeatherTool } from './weather.tool';

@Module({
  imports: [],
  controllers: [WeatherController],
  providers: [WeatherService, WeatherTool],
})
export class WeatherModule implements OnApplicationBootstrap {
  private readonly logger = new Logger(WeatherModule.name);

  onApplicationBootstrap() {
    this.logger.log('WeatherModule initialized');
  }
}
