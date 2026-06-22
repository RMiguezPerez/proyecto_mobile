// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Permite que Metro empaquete archivos .wasm (necesario para expo-sqlite en web)
config.resolver.assetExts.push('wasm');

module.exports = config;
