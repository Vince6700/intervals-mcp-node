# Contributor Guide

This project is a TypeScript/Node.js backend service built with the Model Context Protocol SDK and Axios. All source code lives under `src` and compiled output goes to `dist`.

## Development Environment
- Use Node.js 18.0.0 or higher
- Install dependencies with `npm install`
- Build with `npm run build`
- Run in development mode with `npm run dev`

## Testing Instructions
- Run tests with `npm test` (tests to be implemented)
- Ensure linting passes with `npm run lint`
- Build should complete without errors: `npm run build`

## PR Instructions
- Use concise commit messages
- Title pull requests using the format `[intervals-mcp-node] <brief description>`
- Describe any manual testing steps performed and mention whether tests and linting passed

## Code Style
- TypeScript with strict type checking enabled
- Use ESLint for code style enforcement
- Follow existing patterns in the codebase
- Add JSDoc comments for exported functions
