# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install          # Install dependencies
node agent.js        # Run the CLI chatbot
```

Requires `ANTHROPIC_API_KEY` environment variable to be set.

## Architecture

Single-file Node.js CLI app (`agent.js`). It creates an Anthropic client, opens a readline interface for stdin/stdout, and runs an async `ask()` loop that:
1. Prompts the user for input
2. Sends it to the Claude API (`claude-3-5-sonnet-20241022`, max 1000 tokens) as a fresh single-turn message
3. Prints the response and recurses

**Note:** Each turn is stateless — conversation history is not accumulated between turns.

**Known issue:** `agent.js` uses ES module `import` syntax but `package.json` has `"type": "commonjs"`. If you hit a syntax error on startup, either change `package.json` to `"type": "module"` or convert the imports to `require()`.
