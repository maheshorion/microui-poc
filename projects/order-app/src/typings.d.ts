// projects/<app>/src/typings.d.ts
// Minimal ambient declaration so test-only imports like `import { Buffer } from 'buffer'`
// do not break the Angular application build.
declare module 'buffer' {
  export const Buffer: any;
}
