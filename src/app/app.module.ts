import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { McpModule } from '@rekog/mcp-nest';
import { WeatherModule } from 'src/modules/weather/weather.module';
import { GreetingModule } from 'src/modules/greeting/greeting.module';

@Module({
  imports: [
    McpModule.forRoot({
      name: 'simple-nestjs-mcp',
      version: '1.0.0',
    }),
    WeatherModule,
    GreetingModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
