import { Injectable } from '@nestjs/common';

@Injectable()
export class WeatherService {
  // Async not actually needed here!
  async getWeatherWithLocation(city: string) {
    // Simulating fetching weather with location
    return `Ther weather in ${city} is very sunny!`;
  }
}
