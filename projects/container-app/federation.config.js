// projects/container-app/federation.config.js
// For development using the iframe dev-shim, keep remotes empty so the runtime
// does not attempt to fetch remoteEntry.json from remotes.
// In production or for real MF testing, replace remotes with the real endpoints.
module.exports = {
  name: 'container-app',
  // EMPTY remotes prevents the Module Federation runtime from trying to load remotes.
  remotes: {},
  features: { ignoreUnusedDeps: true },
};
