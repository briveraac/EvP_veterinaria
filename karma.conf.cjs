/* global module */
// Karma ejecuta las pruebas de Jasmine dentro de Chrome (sin ventana).
// esbuild empaqueta los módulos ES de src/ para que el navegador pueda cargarlos.
module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    plugins: ['karma-jasmine', 'karma-chrome-launcher', 'karma-esbuild'],
    files: [{ pattern: 'tests/jasmine/**/*.spec.js', watched: false }],
    preprocessors: { 'tests/jasmine/**/*.spec.js': ['esbuild'] },
    esbuild: {
      target: 'es2022',
      sourcemap: 'inline',
      // Vite entrega import.meta.env; aquí no existe, así que lo dejamos vacío.
      define: { 'import.meta.env': '{}' }
    },
    reporters: ['progress'],
    browsers: ['ChromeHeadless'],
    singleRun: false,
    restartOnFileChange: true
  });
};
