const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const DependencyExtractionWebpackPlugin = require('@wordpress/dependency-extraction-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const path = require('path');
const isDevelopment = process.env.NODE_ENV === 'development';

module.exports = {
	...defaultConfig,
	mode: 'production',
	entry: {
		settings: path.resolve(__dirname, './src/settings/index.js'),
		'main-styles': path.resolve(__dirname, './src/scss/main.scss'),
		frontend: path.resolve(__dirname, './assets/frontend.js'),
		editor: path.resolve(__dirname, './assets/editor.js'),
	},
	output: {
		path: path.resolve(__dirname, './build'),
		filename: '[name].js',
	},
	plugins: [
		new MiniCssExtractPlugin({
			filename: isDevelopment ? '[name].css' : '[name].css',
			chunkFilename: isDevelopment ? '[id].css' : '[id].css',
		}),
		new DependencyExtractionWebpackPlugin(),
	],
};
