import commons from './config/prettier.js';

// Formats this repo with the same config it publishes as @techletariats/commons/prettier.
const config = { ...commons, tailwindStylesheet: './.storybook/preview.css' };

export default config;
