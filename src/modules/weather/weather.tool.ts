import { Injectable } from '@nestjs/common';
import { WeatherService } from './weather.service';
import { Resource, Tool } from '@rekog/mcp-nest';
import { z } from 'zod';

@Injectable()
export class WeatherTool {
  constructor(private weatherService: WeatherService) {}

  @Tool({
    name: 'get-weather-with-location',
    description: 'Returns the weather given the location',
    parameters: z.object({
      city: z.string().default('Singapore'),
    }),
  })
  async getWeatherWithLocation({ city }) {
    const weather = await this.weatherService.getWeatherWithLocation(city);

    return {
      content: [{ type: 'text', text: weather }],
    };
  }

  @Resource({
    uri: 'mcp://get-weather-with-location/{city}',
    name: 'Get Weather With Location',
    description: 'Returns the weather given the location',
    mimeType: 'text/plain',
  })
  async getWeatherWithLocationResource({ uri, city }: { uri: string; city: string }) {
    return {
      content: [
        {
          uri,
          text: `The current weather in ${city} is sunny`,
          mimeType: 'text/plain',
        },
      ],
    };
  }
}
