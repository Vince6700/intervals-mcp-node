# Quick Start Guide

This guide will help you get the Intervals.icu MCP Server up and running in minutes.

## Prerequisites

- Node.js 18.0.0 or higher
- An Intervals.icu account with an API key
- Claude Desktop app (or another MCP client)

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure Environment

```bash
cp .env.example .env
```

Edit `.env` and add your credentials:

```env
API_KEY=your_api_key_from_intervals_icu
ATHLETE_ID=i12345  # Your athlete ID from Intervals.icu
```

### Finding Your Credentials

**API Key:**
1. Go to https://intervals.icu
2. Login to your account
3. Navigate to Settings → API
4. Generate a new API key

**Athlete ID:**
- Look at your Intervals.icu URL when logged in
- It will be something like: `https://intervals.icu/athlete/i12345/calendar`
- Your athlete ID is `i12345`

## Step 3: Build the Project

```bash
npm run build
```

This compiles TypeScript to JavaScript in the `dist/` directory.

## Step 4: Configure Claude Desktop

Edit your Claude Desktop config file:

**macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`  
**Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

Add this configuration (update the path to match your system):

```json
{
  "mcpServers": {
    "Intervals.icu": {
      "command": "node",
      "args": [
        "/absolute/path/to/intervals-mcp-node/dist/index.js"
      ],
      "env": {
        "API_KEY": "your_api_key_here",
        "ATHLETE_ID": "i12345",
        "INTERVALS_API_BASE_URL": "https://intervals.icu/api/v1"
      }
    }
  }
}
```

**Important:** Use the absolute path to your project directory!

## Step 5: Restart Claude Desktop

Close and reopen Claude Desktop completely. The Intervals.icu tools should now be available.

## Test It Out

Try these prompts in Claude:

- "Show me my recent activities from Intervals.icu"
- "What are my upcoming workouts?"
- "Show my wellness data for the past week"
- "Get details for activity [activity_id]"

## Troubleshooting

### Server doesn't appear in Claude

1. Check that the path in `claude_desktop_config.json` is correct and absolute
2. Verify the `dist/index.js` file exists after building
3. Look at Claude's logs (Help → View Logs) for error messages

### API authentication errors

1. Double-check your API key in the `.env` file
2. Ensure your athlete ID is correct (should start with 'i')
3. Try generating a new API key in Intervals.icu

### Build errors

1. Ensure Node.js 18+ is installed: `node --version`
2. Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
3. Clear the build cache: `rm -rf dist && npm run build`

## Development Mode

To run the server directly without building (with auto-reload):

```bash
npm run dev
```

## Need Help?

- Check the full [README.md](README.md) for detailed documentation
- Review the [AGENTS.md](AGENTS.md) for contribution guidelines
- Open an issue on GitHub if you encounter problems
