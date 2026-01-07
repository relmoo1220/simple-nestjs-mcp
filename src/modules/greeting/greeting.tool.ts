import { Injectable } from '@nestjs/common';
import { GreetingService } from './greeting.service';
import { Resource, Tool } from '@rekog/mcp-nest';
import { z } from 'zod';

@Injectable()
export class GreetingTool {
  constructor(private greetingService: GreetingService) {}

  /**
   * @Tool
   * ------
   * Declares an MCP *Tool*.
   *
   * What it is:
   * - An executable capability exposed to the LLM
   * - Represents an ACTION (verb)
   *
   * When it is used:
   * - The LLM decides to CALL this tool when it needs to "do something"
   * - Example intent: "Say hello", "Generate a greeting", "Perform an action"
   *
   * How it behaves:
   * - Can run business logic
   * - Can call services
   * - May have side effects
   *
   */
  @Tool({
    name: 'greet-hello',
    description: 'Greets Hello',
  })
  async greetHello() {
    const hello = await this.greetingService.greetHello();

    return {
      content: [{ type: 'text', text: hello }],
    };
  }

  /**
   * @Resource
   * ---------
   * Declares an MCP *Resource*.
   *
   * What it is:
   * - A readable piece of data or metadata
   * - Represents INFORMATION (noun)
   *
   * When it is used:
   * - The LLM (or MCP client) FETCHES this resource
   * - Used for discovery, documentation, or static knowledge
   *
   * How it behaves:
   * - Read-only
   * - No side effects
   * - Does NOT execute business logic
   *
   */
  @Resource({
    uri: 'mcp://greet-hello',
    name: 'Greets Hello',
    description: 'Greets Hello',
    mimeType: 'text/plain',
  })
  async getGreetHelloResource({ uri }: { uri: string }) {
    return {
      content: [
        {
          uri,
          text: `Greeting you hello!`,
          mimeType: 'text/plain',
        },
      ],
    };
  }
}
