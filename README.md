# fast-event-dispatcher

> Typed, zero-dependency TypeScript helper library for event dispatcher (b8bb02).

## Overview

A strongly-typed, tree-shakeable collection of `event-dispatcher` helpers (`v1.7.0`) targeting `ES2023` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@grantholt/fast-event-dispatcher";

const batches = chunk(["pulse", "orbit", "cache"], 3);
const cleaned = compact(["pulse", null, "orbit", undefined]);
const tags = unique(["pulse", "pulse", "cache"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

Apache-2.0 © 2026 grantholt
