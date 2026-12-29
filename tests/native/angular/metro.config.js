const path = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');
const { withAngularNative } = require('@ng-native/metro/config.cjs');
const config = getDefaultConfig(__dirname);
config.watchFolders = [path.resolve(__dirname, '../node_modules')];
module.exports = withAngularNative(config);
