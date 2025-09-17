// development environment
export const environment = {
  production: false,
  appName: 'container-or-remote',   // keep whatever you already have (or remove)
  apiBaseUrl: '',                   // keep or remove per your config
  remoteEntryPath: '',              // keep or remove per your config

  // <<<< add this flag so main.ts can read it safely >>>>
  enableNativeFederation: false
};
