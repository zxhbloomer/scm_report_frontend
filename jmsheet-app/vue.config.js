const path = require('path');
// 产出独立的浏览器脚本与样式，后端原件由宿主仓库单独管理。
module.exports = {
  publicPath: './',
  outputDir: 'dist',
  filenameHashing: false,
  productionSourceMap: false,
  lintOnSave: false,
  css: {
    loaderOptions: { css: { url: false } },
    extract: { filename: 'jmsheet.css', chunkFilename: 'jmsheet.css' }
  },
  configureWebpack: {
    output: { filename: 'jmsheet.js', chunkFilename: 'jmsheet.js' },
    optimization: { splitChunks: false, runtimeChunk: false }
  },
  chainWebpack: (config) => {
    config.entryPoints.delete('app');
    config.entry('jmsheet').add('./src/main.js');
    config.plugins.delete('html');
    config.plugins.delete('preload');
    config.plugins.delete('prefetch');
    // src/icons 的独立 SVG 由 sprite loader 打包；其余 SVG 保持 Vue CLI 原规则。
    config.module.rule('svg').exclude.add(path.resolve(__dirname, 'src/icons')).end();
    config.module.rule('icons').test(/\.svg$/).include.add(path.resolve(__dirname, 'src/icons')).end()
      .use('svg-sprite-loader').loader('svg-sprite-loader').options({ symbolId: 'sheet-svg-icon-[name]' });
  },
  devServer: { proxy: { '/jmreport': { target: 'http://localhost:8098', changeOrigin: true } } }
};
