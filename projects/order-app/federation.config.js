module.exports = {
  name: 'order-app',
  exposes: {
    './routes': './src/app/remote-entry/entry.routes.ts',
  },
  features: { ignoreUnusedDeps: true }
};
