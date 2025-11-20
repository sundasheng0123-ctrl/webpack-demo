const path = require('path')

module.exports = (a, b, c) => {
  console.log('a', a);
  console.log('b', b);
  console.log('c', c);
  return {
    entry: './src/main.js',
    output: {
      path: path.join(__dirname, 'dist'),
      // filename: '[name].[contenthash:8].js',
      clean: !0
    },
    module: {
      rules: [
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader']
        },
        {
          test: /\.less$/,
          use: ['style-loader', 'css-loader', 'less-loader']
        },
        {
          test: /\.s[a|c]ss$/,
          use: ['style-loader', 'css-loader', 'sass-loader']
        },
        {
          test: /\.(jpg|jpeg|png|svg|webp)$/,
          type: 'asset',
          // parser: {
          //   dataUrlCondition: {
          //     maxSize: 2000 * 1024 // 4kb
          //   }
          // },
          generator: {
            filename: 'static/[contenthash:8][ext]'
          }
        }
      ]
    },
    plugins: [],
    mode: 'production'
  }
}
