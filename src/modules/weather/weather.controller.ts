import { Body, Controller, Post } from '@nestjs/common';
import { WeatherService } from './weather.service';

@Controller("weather")
export class WeatherController {
  constructor(private readonly weatherService: WeatherService) {}

  @Post()
  async getWeatherWithLocation(@Body() data: { city: string }) {
    return await this.weatherService.getWeatherWithLocation(data.city);
  }
}
