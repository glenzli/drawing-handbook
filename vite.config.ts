import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { buildIndex } from './scripts/indexBook';

const search = 'virtual:handbook-search';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'handbook-search',
      resolveId(id) {
        if (id === search) return '\0' + id;
      },
      load(id) {
        if (id !== '\0' + search) return;
        // Store each chapter name once. Only expand the entries when search opens.
        const sections: Record<string, [string, string][]> = {};
        for (const { slug, part, text } of buildIndex(process.cwd(), (path) => this.addWatchFile(path))) {
          (sections[slug] ??= []).push([part, text]);
        }
        return `export default Object.entries(${JSON.stringify(sections)})
        .flatMap(([slug, rows]) => rows.map(([part, text]) => ({slug, part, text})))`;
      },
    },
  ],
});
