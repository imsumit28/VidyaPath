import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/')) {
              return 'react-vendor';
            }
            if (id.includes('lucide-react') || id.includes('canvas-confetti')) {
              return 'ui-vendor';
            }
          }
          if (
            id.includes('src/data/quizzesData') ||
            id.includes('src/data/subjectConceptQuestions')
          ) {
            return 'quizzes-data';
          }
          if (id.includes('src/data/curriculumExpansion') || id.includes('src/data/curriculumData')) {
            return 'curriculum-data';
          }
          if (id.includes('src/data/boardExamData') || id.includes('src/data/subjectBooksData')) {
            return 'exam-resources-data';
          }
          return undefined;
        },
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
