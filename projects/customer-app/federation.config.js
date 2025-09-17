module.exports = {
  name: 'customer-app',
  exposes: {
    './routes': './src/app/remote-entry/entry.routes.ts', // path must be correct
  },
  features: { ignoreUnusedDeps: true }
};
