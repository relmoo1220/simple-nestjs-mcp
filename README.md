# Simple Nestjs MCP Project

## Steps to run the project

1. Install

   ```
   npm install
   ```

2. Run the NestJS application (MCP Server)

   ```
   npm run dev
   ```

   **or**

   ```
   npm run start
   ```

3. Use VSCode (MCP Client) to connect to the MCP Server

   Head to `.vscode` directory and open the `mcp.json` file. Click on the `Start` button on top of `simple-nestjs-mcp` to allow VSCode to connect to the NestJS application (MCP Server).

   ![mcp-json.png](./screenshots/mcp-json.png)

## Talking to the MCP Server via an LLM (VSCode)

Once the NestJS application (MCP Server) is running and VSCode has successfully connected to it, the MCP server becomes available to any MCP-enabled LLM inside VSCode, such as:

- GitHub Copilot Chat
- Other VSCode chat-based AI extensions that support MCP

At this point, VSCode acts as:

- MCP Client
- LLM Host
- Tool & Resource Router

### How to interact with the MCP Server

1. Open GitHub Copilot Chat (or another MCP-capable chat interface in VSCode)

Ask a natural language question, for example:

```
What’s the weather in Tokyo?
```

## What actually happens when the user asks for weather

**User types:**

```
What’s the weather in Tokyo?
```

**What the LLM does (step-by-step):**

1. MCP tells the LLM:
   - Available Tool: `get-weather-with-location(city)`
   - Available Resource: `mcp://get-weather-with-location/{city}`
2. LLM thinks:
   - I need live weather for a specific city.
3. That requires:
   - Calling a service
   - Possibly an API
   - Dynamic data
4. Therefore:
   - 👉 Only a Tool can do that
   - ✅ Tool is called
   - ❌ Resource is ignored

## Additional Information

### Tools

- Are invoked by name
- Are imperative (“do this”)
- Do not have URIs
- Execute logic or actions, often dynamic
- Typically used for live queries or API calls

```ts
@Tool({
  name: 'get-weather-with-location',
  parameters: { city: z.string() }
})
async getWeatherWithLocation({ city }) {
  return `The current weather in ${city} is sunny.`;
}
```

#### When it’s used:

- User asks: “What’s the weather in Tokyo?”
- The LLM decides it needs fresh data → calls the Tool
- The Tool executes and returns the result
- No URI is involved; VS Code routes the call to the MCP server based on the Tool name

#### Mental model:

> Think of Tools like “functions” or “commands” — the LLM calls them to do something.

### Resources

- Are fetched by URI
- Are declarative (“give me the data at this address”)
- Must have unique URIs (no overlapping patterns)
- Represent data at a fixed location
- Useful for static or cacheable data, schemas, configs, or referenceable snapshots

```ts
@Resource({
  uri: 'mcp://weather/cities',
  name: 'Supported Cities',
  description: 'List of cities the weather service supports',
  mimeType: 'application/json'
})
async listSupportedCities() {
  return {
    content: [
      {
        uri: 'mcp://weather/cities',
        text: JSON.stringify(['Tokyo', 'Singapore', 'London']),
        mimeType: 'application/json'
      }
    ]
  };
}
```

#### When it’s used:

- LLM or user explicitly requests: mcp://weather/cities
- MCP server executes the resource handler and returns the data
- If no one references the URI, the resource is never invoked

#### Mental model:

> Think of Resources like “files” or “addresses” — the LLM can read them, but they do not execute actions.

## Libraries Used

```
npm install @rekog/mcp-nest @modelcontextprotocol/sdk zod@^3
```
