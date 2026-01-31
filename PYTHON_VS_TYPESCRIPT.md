# Python vs TypeScript Implementation

This document outlines the key differences between the Python and TypeScript implementations of the Intervals.icu MCP Server.

## Architecture Comparison

### Python Version
- **Framework:** FastMCP (MCP Python SDK)
- **HTTP Client:** httpx (async)
- **Package Manager:** uv
- **Type Checking:** mypy (optional, static)
- **Configuration:** python-dotenv

### TypeScript Version
- **Framework:** @modelcontextprotocol/sdk
- **HTTP Client:** axios
- **Package Manager:** npm
- **Type Checking:** TypeScript (built-in, strict)
- **Configuration:** dotenv

## File Structure Comparison

### Python
```
src/intervals_mcp_server/
├── api/
│   └── client.py
├── tools/
│   ├── activities.py
│   ├── events.py
│   └── wellness.py
├── utils/
│   ├── validation.py
│   ├── formatting.py
│   ├── dates.py
│   └── types.py
├── config.py
├── server.py
└── mcp_instance.py
```

### TypeScript
```
src/
├── api/
│   └── client.ts
├── tools/
│   ├── activities.ts
│   ├── events.ts
│   └── wellness.ts
├── utils/
│   ├── validation.ts
│   └── formatting.ts
├── config.ts
├── types.ts
└── index.ts
```

## Key Differences

### 1. Type System

**Python:**
- Optional static typing with type hints
- Runtime type checking not enforced
- Uses `dict`, `list`, `Any` for flexible structures

**TypeScript:**
- Strong compile-time type checking
- Interfaces and types defined in `types.ts`
- Catches type errors before runtime

### 2. Module System

**Python:**
```python
from intervals_mcp_server.api.client import make_intervals_request
```

**TypeScript:**
```typescript
import { makeIntervalsRequest } from './api/client.js';
```

Note: TypeScript uses ES modules with `.js` extensions in imports.

### 3. Async/Await

**Python:**
```python
async def get_activities(...):
    result = await make_intervals_request(...)
```

**TypeScript:**
```typescript
export async function getActivities(...): Promise<string> {
    const result = await makeIntervalsRequest(...);
}
```

Both implementations use similar async/await patterns.

### 4. Error Handling

**Python:**
```python
if isinstance(result, dict) and "error" in result:
    return f"Error: {result.get('message')}"
```

**TypeScript:**
```typescript
if ('error' in result) {
    return `Error: ${result.message}`;
}
```

TypeScript uses type guards for discriminated unions.

### 5. Configuration

**Python:**
```python
@dataclass
class Config:
    api_key: str
    athlete_id: str
```

**TypeScript:**
```typescript
const configSchema = z.object({
  apiKey: z.string().default(''),
  athleteId: z.string().default(''),
});
```

TypeScript uses Zod for runtime validation.

### 6. Tool Registration

**Python (FastMCP):**
```python
@mcp.tool()
async def get_activities(...):
    """Get activities for an athlete"""
```

**TypeScript:**
```typescript
const tools: Tool[] = [
  {
    name: 'get_activities',
    description: 'Get activities for an athlete',
    inputSchema: { /* schema */ }
  }
];
```

Python uses decorators, TypeScript uses explicit tool definitions.

### 7. HTTP Client

**Python (httpx):**
```python
response = await httpx_client.request(
    url=url,
    method=method,
    headers=headers
)
```

**TypeScript (axios):**
```typescript
const response = await axios.request({
    url,
    method,
    headers
});
```

Both support similar features with slightly different APIs.

## Feature Parity

Both implementations provide:
- ✅ Activity retrieval and details
- ✅ Activity intervals and streams
- ✅ Event management (CRUD operations)
- ✅ Wellness data retrieval
- ✅ Environment-based configuration
- ✅ Error handling and validation
- ✅ Date range support
- ✅ Flexible athlete ID resolution

## Performance Considerations

### Python
- Generally faster startup time
- httpx is highly optimized for async I/O
- FastMCP has minimal overhead

### TypeScript
- Node.js V8 engine is highly optimized
- Slightly slower cold start
- Faster execution for CPU-bound operations
- Better IDE support and refactoring

## Development Experience

### Python
- **Pros:** Simpler syntax, decorator-based tools, mature ecosystem
- **Cons:** Optional typing, requires separate type checker (mypy)

### TypeScript
- **Pros:** Excellent IDE support, compile-time type safety, catch errors early
- **Cons:** Compilation step required, more verbose syntax

## When to Use Which?

### Choose Python if:
- You're already using Python tooling
- You prefer dynamic typing with optional hints
- You want minimal build steps
- Your team is more comfortable with Python

### Choose TypeScript if:
- You need strong type safety
- Your team uses JavaScript/TypeScript
- You want better IDE autocomplete
- You're building in a Node.js ecosystem

## Migration Notes

If migrating from Python to TypeScript:

1. Convert `snake_case` to `camelCase` for variables
2. Replace Python decorators with explicit tool arrays
3. Convert dataclasses to TypeScript interfaces
4. Update async/await syntax (minimal changes)
5. Replace `httpx` with `axios`
6. Update tool registration from decorators to explicit definitions

## Conclusion

Both implementations are feature-complete and production-ready. Choose based on your team's expertise and ecosystem requirements. The TypeScript version offers stronger type safety and better IDE support, while the Python version has a simpler, more concise syntax.
