module.exports = {
  presets: [
    // transpile modern JS -> environment CommonJS code for Jest
    ['@babel/preset-env', { targets: { node: 'current' } }]
  ],
  plugins: []
};
