# Turbopack optional peer dependency reproduction

`with-optional-peer` declares `foo` as an **optional** peer dependency and contains a dead `require('foo')`.

- Webpack (via Next's `OptionalPeerDependencyResolverPlugin`) ignores the missing optional peer.
- Turbopack fails the build because the module cannot be resolved.

## Reproduce

```bash
pnpm install
pnpm build
```

Expected: build succeeds and `/` renders `world`.
Actual (Turbopack / Next 16 default): module resolution error for `foo`.

Compare with webpack:

```bash
pnpm exec next build --webpack
```
