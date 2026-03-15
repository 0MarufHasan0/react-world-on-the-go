import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import eslint from 'vite-plugin-eslint'; // এটি যোগ করুন

export default defineConfig({
  plugins: [react(), eslint()], // এখানে eslint() যোগ করুন
});