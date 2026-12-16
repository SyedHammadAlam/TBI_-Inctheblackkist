import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Hash builds use relative paths (work from any folder); path builds use '/' so nested URLs like /talent/x load assets.
// Preview builds use '' (empty) so asset URLs are bare relative paths (img/logo.png) —
// this works in the artifact sandbox where './' can mis-resolve.
export default defineConfig({ plugins: [react()], base: process.env.VITE_ROUTER === 'hash' ? '' : '/' });
