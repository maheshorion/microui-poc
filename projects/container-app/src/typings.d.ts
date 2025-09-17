// projects/container-app/src/typings.d.ts

// augment global Window
declare global {
  interface Window {
    __DEV_IFRAME?: boolean;
  }
}

// add buffer declaration so Angular build doesn’t error on test-only imports
declare module 'buffer' {
  export const Buffer: any;
}

export {};
